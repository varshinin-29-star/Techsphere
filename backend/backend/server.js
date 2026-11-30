
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());

// Supabase configuration
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error("Missing Supabase configuration in backend/.env");
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("Supabase configuration loaded successfully");

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to TechSphere Backend!",
        status: "Running"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "TechSphere backend is running",
        supabaseConfigured: true
    });
});

// Register user
app.post("/api/auth/register", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required"
            });
        }

        const { data, error } = await supabase.auth.signUp({
            email,
            password
        });

        if (error) {
            return res.status(400).json({
                error: error.message
            });
        }

        res.status(201).json({
            message: "Registration successful",
            user: data.user
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Login user
app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required"
            });
        }

        const { data, error } =
            await supabase.auth.signInWithPassword({
                email,
                password
            });

        if (error) {
            return res.status(401).json({
                error: error.message
            });
        }

        res.json({
            message: "Login successful",
            user: data.user,
            session: data.session
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all blogs
app.get("/api/blogs", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("blogs")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json(data);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Create blog (requires an authenticated user)
app.post("/api/blogs", async (req, res) => {
    try {
        const authHeader = req.headers.authorization || "";
        const token = authHeader.startsWith("Bearer ")
            ? authHeader.slice(7)
            : null;

        if (!token) {
            return res.status(401).json({
                error: "Authentication required"
            });
        }

        const { data: userData, error: authError } =
            await supabase.auth.getUser(token);

        if (authError || !userData.user) {
            return res.status(401).json({
                error: "Invalid or expired token"
            });
        }

        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                error: "Title and content are required"
            });
        }

        const { data, error } = await supabase
            .from("blogs")
            .insert([{
                title,
                content,
                author: userData.user.email
            }])
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            message: "Blog created successfully",
            blog: data
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`TechSphere server running on port ${PORT}`);
});
