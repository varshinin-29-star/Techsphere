require("dotenv").config();

const path = require("node:path");
const express = require("express");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const projectRoot = path.resolve(__dirname, "..");
const port = Number(process.env.PORT) || 3000;
const supabaseUrl = process.env.SUPABASE_URL?.trim() || "";
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY?.trim() || "";
const supabaseAdmin = supabaseUrl && process.env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false }
  })
  : null;

app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.json({ limit: "16kb", type: "application/json" }));

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 90,
  standardHeaders: "draft-8",
  legacyHeaders: false
});
const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false
});
app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    integrations: {
      supabase: Boolean(supabaseUrl && supabaseAnonKey),
      newsletter: Boolean(supabaseAdmin)
    }
  });
});

app.get("/api/config", apiLimiter, (request, response) => {
  const origin = request.get("Origin");
  if (origin && /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(origin)) {
    response.set("Access-Control-Allow-Origin", origin);
    response.vary("Origin");
  }
  if (!supabaseUrl || !supabaseAnonKey) {
    response.status(503).json({ error: "Supabase public configuration is not set on the server." });
    return;
  }
  response.set("Cache-Control", "no-store");
  response.json({ supabaseUrl, supabaseAnonKey });
});

app.post("/api/newsletter", apiLimiter, newsletterLimiter, async (request, response, next) => {
  const email = typeof request.body?.email === "string" ? request.body.email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    response.status(400).json({ error: "Enter a valid email address." });
    return;
  }
  if (!supabaseAdmin) {
    response.status(503).json({ error: "Newsletter signup is not configured on the server." });
    return;
  }

  try {
    const { error } = await supabaseAdmin.from("newsletter_subscriptions").insert({ email });
    if (error?.code === "23505") {
      response.status(200).json({ message: "This email is already subscribed." });
      return;
    }
    if (error) throw error;
    response.status(201).json({ message: "You're subscribed to the TechSphere newsletter." });
  } catch (error) {
    next(error);
  }
});

app.use("/api", apiLimiter, (_request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});

app.use((request, response, next) => {
  const pathname = new URL(request.originalUrl, "http://localhost").pathname;
  if (pathname.startsWith("/backend/") || pathname === "/backend" || pathname.startsWith("/node_modules/")) {
    response.sendStatus(404);
    return;
  }
  next();
});
app.use(express.static(projectRoot, { dotfiles: "deny", index: "index.html" }));

app.use((error, _request, response, _next) => {
  console.error("Unhandled request error:", error);
  if (response.headersSent) return;
  response.status(500).json({ error: "An unexpected server error occurred." });
});

app.listen(port, () => {
  console.log(`TechSphere is listening on http://localhost:${port}`);
});
