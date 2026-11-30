let supabaseConfig = null;
let supabaseConfigError = "";
const ARTICLE_QUIZ_PROGRESS_KEY = "techsphere-article-quiz-progress";
const ARTICLE_READ_PROGRESS_KEY = "techsphere-article-read-progress";
const ARTICLE_READING_LIST_KEY = "techsphere-article-reading-list";
const CODING_PROGRESS_KEY = "techsphere-coding-progress";
const SAMPLE_TOPIC_QUIZ_COUNT = 14;
const THEME_STORAGE_KEY = "techsphere-theme-v2";
const TOPIC_PAGES = {
  "C Programming": "category-c.html",
  "C++": "category-cpp.html",
  Java: "category-java.html",
  Python: "category-python.html",
  JavaScript: "category-javascript.html",
  "React.js": "category-react.html",
  "Node.js": "category-node.html",
  "Data Structures and Algorithms": "category-data-structures.html",
  "Database Management": "category-database.html",
  "Artificial Intelligence": "category-ai.html",
  "Machine Learning": "category-machine-learning.html",
  Cybersecurity: "category-cybersecurity.html",
  "Cloud Computing": "category-cloud.html",
  "Web Development": "category-web-development.html"
};
const SAMPLE_COURSES = [
  { title: "C Programming Fundamentals", description: "Learn variables, functions, pointers, and memory with clear, hands-on examples.", category: "C Programming", level: "Beginner", duration_minutes: 300, topic: "C Programming" },
  { title: "C++ Core Concepts", description: "Explore modern C++ syntax, object-oriented design, and the standard library.", category: "C++", level: "Beginner", duration_minutes: 360, topic: "C++" },
  { title: "Java Foundations", description: "Build a strong base in Java syntax, classes, collections, and common patterns.", category: "Java", level: "Beginner", duration_minutes: 360, topic: "Java" },
  { title: "Python for Problem Solving", description: "Use readable Python to practice core programming and algorithmic thinking.", category: "Python", level: "Beginner", duration_minutes: 300, topic: "Python" },
  { title: "Modern JavaScript", description: "Understand the language fundamentals behind interactive web applications.", category: "JavaScript", level: "Beginner", duration_minutes: 300, topic: "JavaScript" },
  { title: "React Fundamentals", description: "Build component-based interfaces and learn state, props, and effects.", category: "React.js", level: "Beginner", duration_minutes: 360, topic: "React.js" },
  { title: "Build APIs with Node.js", description: "Create server-side applications with Node.js, routing, and asynchronous patterns.", category: "Node.js", level: "Intermediate", duration_minutes: 420, topic: "Node.js" },
  { title: "Data Structures and Algorithms", description: "Practice arrays, trees, graphs, complexity, and reusable problem-solving patterns.", category: "Data Structures and Algorithms", level: "Beginner", duration_minutes: 420, topic: "Data Structures and Algorithms" },
  { title: "Database Management Essentials", description: "Learn relational data modeling, SQL queries, and practical database design.", category: "Database Management", level: "Beginner", duration_minutes: 360, topic: "Database Management" },
  { title: "Artificial Intelligence Fundamentals", description: "Get an accessible introduction to AI concepts and real-world applications.", category: "Artificial Intelligence", level: "Beginner", duration_minutes: 300, topic: "Artificial Intelligence" },
  { title: "Machine Learning Foundations", description: "Understand datasets, model training, evaluation, and common ML workflows.", category: "Machine Learning", level: "Beginner", duration_minutes: 420, topic: "Machine Learning" },
  { title: "Cybersecurity Essentials", description: "Explore secure coding, safe data handling, and foundational security principles.", category: "Cybersecurity", level: "Beginner", duration_minutes: 300, topic: "Cybersecurity" },
  { title: "Cloud Computing Basics", description: "Explore cloud infrastructure, deployment concepts, and scalable services.", category: "Cloud Computing", level: "Beginner", duration_minutes: 300, topic: "Cloud Computing" },
  { title: "Web Development Foundations", description: "Build for the web with browser fundamentals and accessible interfaces.", category: "Web Development", level: "Beginner", duration_minutes: 360, topic: "Web Development" }
].map((course, index) => ({ ...course, id: `sample-course-${index + 1}`, demo: true }));
const CODING_CHALLENGES = [
  { level: "BEGINNER", category: "Arrays", question: "What is the time complexity of accessing an array element by index?", options: [["O(1)", "O(1)"], ["O(log n)", "O(log n)"], ["O(n)", "O(n)"]], answer: "O(1)", explanation: "Array indexing calculates an element's position directly, so access is constant time." },
  { level: "BEGINNER", category: "Searching", question: "What must be true before using binary search on a collection?", options: [["sorted", "The values are sorted"], ["unique", "Every value is unique"], ["linked", "The values are stored in a linked list"]], answer: "sorted", explanation: "Binary search needs sorted values so it can safely discard half of the remaining search space." },
  { level: "BEGINNER", category: "Python", question: "Which statement about a Python tuple is correct?", options: [["immutable", "It cannot be changed after creation"], ["sorted", "It always keeps values sorted"], ["unique", "It rejects duplicate values"]], answer: "immutable", explanation: "Tuples are immutable sequences; their elements cannot be reassigned after creation." },
  { level: "BEGINNER", category: "JavaScript", question: "What does the === operator do in JavaScript?", options: [["strict", "Compares value and type without coercion"], ["assign", "Assigns a value to a variable"], ["convert", "Converts both values to strings"]], answer: "strict", explanation: "Strict equality compares values without converting their types first." },
  { level: "BEGINNER", category: "SQL", question: "Which SQL command removes rows from a table?", options: [["DELETE", "DELETE"], ["ALTER", "ALTER"], ["SELECT", "SELECT"]], answer: "DELETE", explanation: "DELETE removes rows from a table; use a WHERE clause when you only intend to remove selected rows." },
  { level: "BEGINNER", category: "Data Structures", question: "Which order does a stack use?", options: [["lifo", "Last in, first out"], ["fifo", "First in, first out"], ["random", "Random order"]], answer: "lifo", explanation: "A stack returns the most recently added item first: last in, first out." },
  { level: "BEGINNER", category: "Web", question: "What does the HTTP status code 404 mean?", options: [["missing", "The requested resource was not found"], ["success", "The request succeeded"], ["server", "The server encountered an internal error"]], answer: "missing", explanation: "HTTP 404 means the server could not find the requested resource." },
  { level: "BEGINNER", category: "CSS", question: "Which CSS declaration starts a flexbox layout?", options: [["flex", "display: flex"], ["grid", "position: grid"], ["align", "layout: align"]], answer: "flex", explanation: "Setting display: flex makes an element a flex container." },
  { level: "INTERMEDIATE", category: "Hash Tables", question: "What is the average-case lookup time for a well-sized hash table?", options: [["constant", "O(1)"], ["linear", "O(n)"], ["logarithmic", "O(log n)"]], answer: "constant", explanation: "Hash tables provide average-case constant-time lookup, though collisions can affect the worst case." },
  { level: "INTERMEDIATE", category: "Recursion", question: "What prevents a recursive function from calling itself forever?", options: [["base", "A base case"], ["loop", "A for loop"], ["import", "An import statement"]], answer: "base", explanation: "A base case stops recursion once the problem has reached a simple, terminating condition." },
  { level: "INTERMEDIATE", category: "JavaScript", question: "What is the scope of a variable declared with let inside a for loop?", options: [["block", "The loop's block"], ["global", "The entire script"], ["function", "Every function in the file"]], answer: "block", explanation: "let is block-scoped, so a declaration inside the loop is limited to that block." },
  { level: "BEGINNER", category: "Queues", question: "Which item does a queue remove first?", options: [["first", "The item added earliest"], ["last", "The item added most recently"], ["middle", "The item nearest the middle"]], answer: "first", explanation: "A queue follows first in, first out (FIFO), removing the oldest item first." },
  { level: "INTERMEDIATE", category: "Graphs", question: "Which algorithm finds shortest paths in an unweighted graph?", options: [["bfs", "Breadth-first search"], ["dfs", "Depth-first search"], ["quick", "Quicksort"]], answer: "bfs", explanation: "Breadth-first search explores vertices level by level, finding shortest paths by edge count in unweighted graphs." },
  { level: "INTERMEDIATE", category: "Python", question: "What is the average-case lookup time for a key in a Python dictionary?", options: [["constant", "O(1)"], ["linear", "O(n)"], ["logarithmic", "O(log n)"]], answer: "constant", explanation: "Python dictionaries use hash tables, giving average-case constant-time key lookup." },
  { level: "INTERMEDIATE", category: "SQL", question: "What does a LEFT JOIN return when a left-table row has no match?", options: [["nulls", "The left row with NULL values for right-table columns"], ["omit", "Nothing; the left row is omitted"], ["error", "A query error"]], answer: "nulls", explanation: "A LEFT JOIN keeps every left-table row and fills unmatched right-table columns with NULL." },
  { level: "INTERMEDIATE", category: "JavaScript", question: "When does a .then() handler on a Promise run?", options: [["fulfilled", "After the Promise fulfills"], ["immediate", "Immediately, before the Promise settles"], ["cancelled", "Only after the Promise is cancelled"]], answer: "fulfilled", explanation: "A .then() fulfillment handler runs after its Promise resolves successfully." },
  { level: "INTERMEDIATE", category: "Algorithms", question: "What is the time complexity of merge sort in the average case?", options: [["nlogn", "O(n log n)"], ["n", "O(n)"], ["n2", "O(n²)"]], answer: "nlogn", explanation: "Merge sort divides the input into logarithmically many levels and processes all n elements at each level." },
  { level: "INTERMEDIATE", category: "Searching", question: "How many elements can binary search inspect in a sorted array of n items, asymptotically?", options: [["logn", "O(log n)"], ["n", "O(n)"], ["one", "O(1)"]], answer: "logn", explanation: "Each binary search step halves the remaining search range, resulting in logarithmic time." },
  { level: "BEGINNER", category: "Data Structures", question: "What does a set typically do with duplicate values?", options: [["remove", "Stores each distinct value once"], ["repeat", "Stores every duplicate separately"], ["sort", "Automatically sorts all values"]], answer: "remove", explanation: "A set represents distinct values, so adding an existing value does not create another copy." },
  { level: "INTERMEDIATE", category: "React", question: "Why should list items in React have stable keys?", options: [["identify", "So React can track items between renders"], ["style", "To set their CSS styles"], ["fetch", "To load their data from a server"]], answer: "identify", explanation: "Stable keys help React match items between renders and update the correct elements." },
  { level: "BEGINNER", category: "HTTP", question: "Which HTTP status code commonly indicates a resource was created successfully?", options: [["201", "201 Created"], ["204", "204 No Content"], ["404", "404 Not Found"]], answer: "201", explanation: "HTTP 201 Created indicates that a request successfully created a resource." },
  { level: "BEGINNER", category: "SQL", question: "Which pair of properties does a primary key require?", options: [["unique-not-null", "Unique values and no NULLs"], ["indexed-null", "An index and at least one NULL"], ["text-only", "Text values only"]], answer: "unique-not-null", explanation: "A primary key uniquely identifies each row and cannot contain NULL values." },
  { level: "INTERMEDIATE", category: "Stacks", question: "What is the typical time complexity of pushing an item onto a stack?", options: [["constant", "O(1)"], ["linear", "O(n)"], ["logarithmic", "O(log n)"]], answer: "constant", explanation: "A stack push adds an item at the top, which is a constant-time operation." },
  { level: "INTERMEDIATE", category: "Linked Lists", question: "How long does it take to insert a node at the head of a singly linked list?", options: [["constant", "O(1)"], ["linear", "O(n)"], ["logarithmic", "O(log n)"]], answer: "constant", explanation: "Head insertion only updates the new node's next pointer and the list head." },
  { level: "INTERMEDIATE", category: "Python", question: "In Python, what does the is operator compare?", options: [["identity", "Whether two references point to the same object"], ["value", "Whether two values are equal"], ["type", "Whether two objects have the same type"]], answer: "identity", explanation: "is checks object identity; use == when you want to compare values." }
];
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const state = {
  supabase: null,
  user: null,
  courses: [],
  coursesAreDemo: false,
  courseFallbackMessage: "",
  articles: [],
  likes: [],
  bookmarks: new Set(),
  filter: ""
};

const SAMPLE_QUIZZES = {
  "C Programming": {
    question: "What does a pointer store?",
    options: [["value", "The value of every variable"], ["address", "The address of an object"], ["type", "The type name of a variable"]],
    answer: "address",
    explanation: "A pointer stores the address of another object."
  },
  "C++": {
    question: "Which container keeps its keys ordered?",
    options: [["vector", "std::vector"], ["unordered", "std::unordered_map"], ["map", "std::map"]],
    answer: "map",
    explanation: "std::map maintains keys in order."
  },
  Java: {
    question: "What does a Java interface primarily describe?",
    options: [["behavior", "A contract of behavior"], ["memory", "A memory address"], ["thread", "A running thread"]],
    answer: "behavior",
    explanation: "An interface describes methods that an implementing class provides."
  },
  Python: {
    question: "How can a list comprehension filter values?",
    options: [["if", "Add an if clause"], ["return", "Add a return keyword"], ["class", "Add a class declaration"]],
    answer: "if",
    explanation: "An if clause filters values in a comprehension."
  },
  JavaScript: {
    question: "When is Promise.all useful?",
    options: [["parallel", "Waiting for independent promises together"], ["sort", "Sorting an array"], ["cancel", "Cancelling a promise"]],
    answer: "parallel",
    explanation: "Promise.all waits for multiple promises to settle together."
  },
  "React.js": {
    question: "What should a React interaction update to change the rendered UI?",
    options: [["state", "React state"], ["html", "The DOM directly"], ["css", "A stylesheet file"]],
    answer: "state",
    explanation: "Update state and let React render the UI from that state."
  },
  "Node.js": {
    question: "What helps a Node.js server stay responsive?",
    options: [["blocking", "Blocking the event loop for each request"], ["async", "Keeping I/O work asynchronous"], ["serial", "Running every request in a long serial loop"]],
    answer: "async",
    explanation: "Asynchronous I/O lets Node handle other work while waiting."
  },
  "Data Structures and Algorithms": {
    question: "What must be true before using binary search?",
    options: [["sorted", "The data is sorted"], ["random", "The data is random"], ["unique", "Every value is unique"]],
    answer: "sorted",
    explanation: "Binary search relies on sorted data to discard half the search space."
  },
  "Database Management": {
    question: "What is one trade-off of adding a database index?",
    options: [["storage", "It uses storage and adds work to writes"], ["backup", "It removes the need for backups"], ["duplicates", "It prevents every duplicate"]],
    answer: "storage",
    explanation: "Indexes use storage and add work to inserts and updates."
  },
  "Artificial Intelligence": {
    question: "What do embeddings represent?",
    options: [["vectors", "Text as numerical vectors"], ["files", "Text as image files"], ["passwords", "Text as passwords"]],
    answer: "vectors",
    explanation: "Embedding models map text into vectors that can be compared for similarity."
  },
  "Machine Learning": {
    question: "Why evaluate a model on held-out data?",
    options: [["unseen", "To estimate performance on examples it did not train on"], ["faster", "To make training run faster"], ["larger", "To increase the training set automatically"]],
    answer: "unseen",
    explanation: "Held-out data helps measure how the model performs on unseen examples."
  },
  Cybersecurity: {
    question: "How should an application store user passwords?",
    options: [["plain", "As plain text"], ["salted", "As salted hashes from a password-hashing algorithm"], ["encoded", "As reversible encoded text"]],
    answer: "salted",
    explanation: "Store salted password hashes using a maintained password-hashing algorithm."
  },
  "Cloud Computing": {
    question: "What is horizontal scaling?",
    options: [["bigger", "Making one server larger"], ["instances", "Adding more application instances"], ["backup", "Copying data to a backup"]],
    answer: "instances",
    explanation: "Horizontal scaling adds more instances to handle demand."
  },
  "Web Development": {
    question: "What does a browser commonly do to find a server for a URL?",
    options: [["resolve", "Resolve the host name to an address"], ["compile", "Compile the page into a native app"], ["encrypt", "Encrypt the URL text itself"]],
    answer: "resolve",
    explanation: "The browser resolves the host name before connecting to the server."
  }
};

const SAMPLE_ARTICLES = [
  { category: "C Programming", title: "Pointers in C: a practical mental model", description: "Understand addresses, pointers, and safe access to values in memory.", body: "A pointer stores the address of another object. The type of a pointer tells C how to interpret the bytes at that address when you dereference it.\n\nUse the address-of operator (&) to get an object's address and the dereference operator (*) to access the pointed-to value. Always initialize pointers and check that they point to a valid object before dereferencing.", author_name: "TechSphere Editors" },
  { category: "C++", title: "Choose the right C++ container", description: "Compare vectors, maps, and sets by the operations your program needs.", body: "Use std::vector for a sequence you access by index and grow at the end. It keeps elements contiguous, which is efficient for iteration and cache use.\n\nUse std::map when you need ordered keys, or std::unordered_map when average-case fast lookup matters more than ordering. Prefer standard containers so ownership and cleanup stay explicit.", author_name: "TechSphere Editors" },
  { category: "Java", title: "A first look at Java interfaces", description: "Learn how interfaces define behavior without tying code to one implementation.", body: "An interface describes methods that a class promises to provide. Code that depends on the interface can work with many implementations, which makes it easier to replace or test components.\n\nDeclare a variable using the interface type, then assign an object of a class that implements it. This keeps callers focused on what an object can do rather than how it does it.", author_name: "TechSphere Editors" },
  { category: "Python", title: "Write clearer Python with comprehensions", description: "Turn a simple loop into a readable transformation of a collection.", body: "A list comprehension creates a new list from an iterable: [value * 2 for value in values]. Add an if clause when you want to filter items as part of the transformation.\n\nUse a normal loop when the logic has several steps or side effects. The clearest version is the one a reader can understand quickly.", author_name: "TechSphere Editors" },
  { category: "JavaScript", title: "Promises and async JavaScript", description: "Follow asynchronous work with promises and async/await.", body: "A promise represents work that may finish later, either with a value or an error. The async keyword makes a function return a promise, and await lets that function pause until a promise settles.\n\nWrap awaited operations in try/catch when you need to handle failures. For independent tasks, Promise.all can wait for several promises together.", author_name: "TechSphere Editors" },
  { category: "React.js", title: "Thinking in React components", description: "Break an interface into reusable pieces and keep state close to where it is used.", body: "Start by splitting the interface into components with clear responsibilities. Pass data down through props and keep state in the closest common owner of the elements that need it.\n\nWhen a user interaction changes the UI, update state instead of editing the DOM directly. React then renders the affected components from the new state.", author_name: "TechSphere Editors" },
  { category: "Node.js", title: "Build a small Node.js HTTP server", description: "See how Node handles requests and sends responses without blocking the event loop.", body: "Node.js runs JavaScript outside the browser and provides APIs for networking and file access. An HTTP server registers a request handler that receives each request and writes a response.\n\nKeep handlers focused, validate incoming data, and handle errors deliberately. For larger applications, a framework such as Express provides routing and middleware conventions.", author_name: "TechSphere Editors" },
  { category: "Data Structures and Algorithms", title: "Binary search, without the mystery", description: "Use a sorted sequence to discard half the remaining search space at each step.", body: "Binary search works on sorted data. Compare the target with the middle element; if they differ, continue only in the half where the target could still appear.\n\nEach comparison halves the search interval, so the number of steps grows logarithmically. Keep the low and high bounds precise, and test empty input and values at both ends.", author_name: "TechSphere Editors" },
  { category: "Database Management", title: "Why database indexes matter", description: "Learn how an index can speed up common lookups and when it adds overhead.", body: "A database index is an auxiliary structure that helps locate rows without scanning an entire table. Index columns used often in filters, joins, and ordering when query plans show they are a bottleneck.\n\nIndexes consume storage and add work to inserts and updates. Measure representative queries and keep indexes aligned with actual access patterns.", author_name: "TechSphere Editors" },
  { category: "Artificial Intelligence", title: "Embeddings explained with a tiny search engine", description: "Represent text as vectors so related ideas can be found by similarity.", body: "An embedding model maps text into a list of numbers. Texts with related meaning often have vectors that are close under a similarity measure such as cosine similarity.\n\nA semantic search system embeds documents and a query, then ranks documents by similarity. Embeddings support discovery, but results should still be evaluated against real user questions.", author_name: "TechSphere Editors" },
  { category: "Machine Learning", title: "A practical machine-learning workflow", description: "Move from a clear question to a tested model without skipping evaluation.", body: "Define the prediction goal and choose a metric that reflects the cost of mistakes. Split data into training and evaluation sets before fitting so you can measure performance on examples the model did not learn from.\n\nStart with a simple baseline, inspect errors, and improve one thing at a time. Keep preprocessing consistent between training and production.", author_name: "TechSphere Editors" },
  { category: "Cybersecurity", title: "Safer passwords with hashing", description: "Understand why password storage needs a password-specific hashing function.", body: "Applications should never store users' plain-text passwords. Store a salted hash created with a password-hashing algorithm designed to make guessing expensive, such as Argon2id, bcrypt, or scrypt.\n\nUse a maintained library with sensible parameters, and never invent a custom hash scheme. A unique salt prevents identical passwords from producing identical stored hashes.", author_name: "TechSphere Editors" },
  { category: "Cloud Computing", title: "What makes cloud services scalable?", description: "Explore how managed infrastructure can adapt to changing application demand.", body: "Cloud platforms provide on-demand compute, storage, and networking. Applications can scale vertically by using larger instances or horizontally by adding more instances behind a load balancer.\n\nScaling does not remove the need for capacity planning. Monitor latency, errors, and resource use, and design stateful components so instances can be added or replaced safely.", author_name: "TechSphere Editors" },
  { category: "Web Development", title: "What happens when you type a URL?", description: "Follow a browser request from name lookup through rendering the response.", body: "The browser parses the URL, resolves the host name to an address, and establishes a connection to the server. It sends an HTTP request and receives a response with headers and content.\n\nThe browser then parses HTML, discovers linked resources, and builds the page for display. Caching, secure connections, and efficient assets all affect how quickly the page appears.", author_name: "TechSphere Editors" }
].map((article, index) => ({
  ...article,
  id: `sample-${index + 1}`,
  demo: true,
  quiz: SAMPLE_QUIZZES[article.category]
}));

function status(selector, message, isError = false) {
  const element = typeof selector === "string" ? $(selector) : selector;
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("error-message", isError);
  element.classList.remove("hidden");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function readArticleQuizProgress() {
  try {
    const saved = localStorage.getItem(ARTICLE_QUIZ_PROGRESS_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new TypeError("Saved article quiz progress has an invalid format.");
    }
    return Object.entries(parsed).reduce((progress, [quizId, result]) => {
      const score = Number(result?.score);
      const total = Number(result?.total);
      if (/^sample-(?:[1-9]|1[0-4])$/.test(quizId) && Number.isInteger(score) && Number.isInteger(total)
        && score >= 0 && total > 0 && score <= total) {
        progress[quizId] = { score, total };
      }
      return progress;
    }, {});
  } catch (error) {
    console.error("Could not read article quiz progress:", error);
    return {};
  }
}

function readArticleReadProgress() {
  try {
    const saved = localStorage.getItem(ARTICLE_READ_PROGRESS_KEY);
    if (!saved) return new Set();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Saved article reading progress has an invalid format.");
    }
    return new Set(parsed.filter((articleId) => typeof articleId === "string"
      && /^sample-(?:[1-9]|1[0-4])$/.test(articleId)));
  } catch (error) {
    console.error("Could not read article reading progress:", error);
    return new Set();
  }
}

function updateArticleReadProgress(articleId, isRead) {
  if (!/^sample-(?:[1-9]|1[0-4])$/.test(articleId)) return false;
  const completed = readArticleReadProgress();
  if (isRead) completed.add(articleId);
  else completed.delete(articleId);
  try {
    localStorage.setItem(ARTICLE_READ_PROGRESS_KEY, JSON.stringify([...completed]));
    renderArticleQuizProgress();
    return true;
  } catch (error) {
    console.error("Could not save article reading progress:", error);
    return false;
  }
}

function readCodingChallengeProgress() {
  const emptyProgress = { attempts: 0, correct: 0, solved: [] };
  try {
    const saved = localStorage.getItem(CODING_PROGRESS_KEY);
    if (!saved) return emptyProgress;
    const parsed = JSON.parse(saved);
    const attempts = Number(parsed?.attempts);
    const correct = Number(parsed?.correct);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)
      || !Number.isInteger(attempts) || attempts < 0
      || !Number.isInteger(correct) || correct < 0 || correct > attempts
      || !Array.isArray(parsed.solved)) {
      throw new TypeError("Saved coding progress has an invalid format.");
    }
    const solved = [...new Set(parsed.solved.filter((id) => typeof id === "string" && /^coding-(?:[1-9]|1\d|2[0-5])$/.test(id)))];
    return { attempts, correct, solved };
  } catch (error) {
    console.error("Could not read coding challenge progress:", error);
    return emptyProgress;
  }
}

function saveCodingChallengeProgress(progress) {
  try {
    localStorage.setItem(CODING_PROGRESS_KEY, JSON.stringify(progress));
    renderCodingChallengeProgress();
    return true;
  } catch (error) {
    console.error("Could not save coding challenge progress:", error);
    return false;
  }
}

function renderCodingChallengeProgress() {
  if (!$("#coding-progress")) return;
  const progress = readCodingChallengeProgress();
  const solved = progress.solved.length;
  const accuracy = progress.attempts ? Math.round((progress.correct / progress.attempts) * 100) : 0;
  const completion = Math.round((solved / CODING_CHALLENGES.length) * 100);
  $("#coding-solved-count").textContent = String(solved);
  $("#coding-attempt-count").textContent = String(progress.attempts);
  $("#coding-accuracy").textContent = `${accuracy}%`;
  $("#coding-progress-bar").style.width = `${completion}%`;
  $("#coding-progress-bar").parentElement.setAttribute("aria-valuenow", String(completion));
  $("#coding-progress-status").textContent = progress.attempts
    ? "Coding challenge stats are saved in this browser."
    : "Answer coding questions to start tracking your progress. Stats are saved in this browser.";
}

function readSampleReadingList() {
  try {
    const saved = localStorage.getItem(ARTICLE_READING_LIST_KEY);
    if (!saved) return new Set();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Saved reading list has an invalid format.");
    }
    return new Set(parsed.filter((articleId) => typeof articleId === "string"
      && /^sample-(?:[1-9]|1[0-4])$/.test(articleId)));
  } catch (error) {
    console.error("Could not read the sample reading list:", error);
    return new Set();
  }
}

function updateSampleReadingList(articleId, shouldSave) {
  if (!/^sample-(?:[1-9]|1[0-4])$/.test(articleId)) return false;
  const saved = readSampleReadingList();
  if (shouldSave) saved.add(articleId);
  else saved.delete(articleId);
  try {
    localStorage.setItem(ARTICLE_READING_LIST_KEY, JSON.stringify([...saved]));
    renderSampleReadingList();
    return true;
  } catch (error) {
    console.error("Could not save the sample reading list:", error);
    return false;
  }
}

function renderSampleReadingList() {
  const list = $("#reading-list");
  if (!list) return;
  const savedIds = readSampleReadingList();
  const articles = SAMPLE_ARTICLES.filter((article) => savedIds.has(article.id));
  list.innerHTML = articles.map((article) => {
    const page = TOPIC_PAGES[article.category];
    if (!page) {
      console.error(`No topic page is configured for ${article.category}.`);
      return "";
    }
    return `<article class="published-article reading-list-card">
      <span class="editorial-label">${escapeHtml(article.category)}</span>
      <h3>${escapeHtml(article.title)}</h3>
      <p>${escapeHtml(article.description)}</p>
      <div class="article-actions">
        <a class="article-action" href="${page}#article-${encodeURIComponent(article.id)}">Read guide →</a>
        <button class="article-action" type="button" data-remove-reading-list="${escapeHtml(article.id)}">Remove</button>
      </div>
    </article>`;
  }).join("");
  const emptyStatus = $("#reading-list-status");
  if (emptyStatus) {
    if (articles.length) emptyStatus.classList.add("hidden");
    else status(emptyStatus, "Your reading list is empty. Save a sample guide from any topic page.");
  }
}

function initializeCodingChallenges() {
  const form = $("#daily-challenge");
  if (!form) return;
  const options = $("#challenge-options");
  const checkButton = form.querySelector('button[type="submit"]');
  const savedProgress = readCodingChallengeProgress();
  let questionIndex = 0;
  let attempts = savedProgress.attempts;
  let correctAnswers = savedProgress.correct;
  const solved = new Set(savedProgress.solved);

  const renderQuestion = () => {
    const challenge = CODING_CHALLENGES[questionIndex];
    $("#challenge-category").textContent = challenge.category.toUpperCase();
    $("#challenge-level").textContent = challenge.level;
    $("#daily-challenge-question").textContent = challenge.question;
    options.querySelectorAll(".challenge-option").forEach((option) => option.remove());
    challenge.options.forEach(([value, label], index) => {
      const option = document.createElement("label");
      option.className = "challenge-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "challenge-answer";
      input.value = value;
      input.required = index === 0;
      const text = document.createElement("span");
      text.textContent = label;
      option.append(input, text);
      options.append(option);
    });
    form.dataset.answered = "false";
    checkButton.disabled = false;
    $("#challenge-progress").textContent = `Question ${questionIndex + 1} of ${CODING_CHALLENGES.length} · Score ${correctAnswers}/${attempts}`;
    const feedback = $("#challenge-feedback");
    feedback.textContent = "";
    feedback.classList.remove("error-message");
    feedback.classList.add("hidden");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.dataset.answered === "true") return;
    const challenge = CODING_CHALLENGES[questionIndex];
    const answer = new FormData(form).get("challenge-answer");
    const correct = answer === challenge.answer;
    attempts += 1;
    if (correct) {
      correctAnswers += 1;
      solved.add(`coding-${questionIndex + 1}`);
    }
    form.dataset.answered = "true";
    options.querySelectorAll('input[name="challenge-answer"]').forEach((input) => { input.disabled = true; });
    checkButton.disabled = true;
    $("#challenge-progress").textContent = `Question ${questionIndex + 1} of ${CODING_CHALLENGES.length} · Score ${correctAnswers}/${attempts}`;
    const saved = saveCodingChallengeProgress({ attempts, correct: correctAnswers, solved: [...solved] });
    status("#challenge-feedback", `${correct ? "Correct!" : "Not quite."} ${challenge.explanation} ${saved ? "Progress saved." : "Progress could not be saved."}`, !correct || !saved);
  });

  $("#next-challenge")?.addEventListener("click", () => {
    questionIndex = (questionIndex + 1) % CODING_CHALLENGES.length;
    renderQuestion();
  });
  renderQuestion();
}

function saveArticleQuizProgress(quizId, score, total) {
  const progress = readArticleQuizProgress();
  const previous = progress[quizId];
  progress[quizId] = {
    score: Math.max(previous?.score || 0, score),
    total
  };
  try {
    localStorage.setItem(ARTICLE_QUIZ_PROGRESS_KEY, JSON.stringify(progress));
    renderArticleQuizProgress();
    return true;
  } catch (error) {
    console.error("Could not save article quiz progress:", error);
    return false;
  }
}

function renderArticleQuizProgress() {
  const panel = $("#quiz-progress");
  if (!panel) return;
  const progress = readArticleQuizProgress();
  const results = Object.values(progress);
  const topicsQuizzed = results.length;
  const bestAnswers = results.reduce((sum, result) => sum + result.score, 0);
  const articlesRead = readArticleReadProgress().size;
  const percent = Math.min(100, Math.round((topicsQuizzed / SAMPLE_TOPIC_QUIZ_COUNT) * 100));
  const readPercent = Math.min(100, Math.round((articlesRead / SAMPLE_TOPIC_QUIZ_COUNT) * 100));
  $("#quiz-topics-completed").textContent = String(topicsQuizzed);
  $("#quiz-best-answers").textContent = String(bestAnswers);
  $("#read-articles-count").textContent = String(articlesRead);
  $("#quiz-progress-bar").style.width = `${percent}%`;
  $("#quiz-progress-bar").parentElement.setAttribute("aria-valuenow", String(percent));
  $("#read-progress-bar").style.width = `${readPercent}%`;
  $("#read-progress-bar").parentElement.setAttribute("aria-valuenow", String(readPercent));
  $("#quiz-progress-status").textContent = topicsQuizzed || articlesRead
    ? "Quiz scores and reading progress are saved in this browser."
    : "Take article quizzes and mark guides as read to build progress. Saved in this browser.";

  const achievements = [
    { threshold: 1, title: "First steps", description: "Complete your first article quiz." },
    { threshold: 5, title: "Curious learner", description: "Quiz yourself on five different topics." },
    { threshold: SAMPLE_TOPIC_QUIZ_COUNT, title: "Topic explorer", description: "Complete quizzes across all 14 topics." }
  ];
  $("#quiz-achievement-list").innerHTML = achievements.map((achievement) => {
    const unlocked = topicsQuizzed >= achievement.threshold;
    return `<article class="achievement-card${unlocked ? " is-unlocked" : ""}" role="listitem">
      <span class="achievement-icon" aria-hidden="true">${unlocked ? "✓" : "○"}</span>
      <span class="achievement-copy"><strong>${achievement.title}</strong><small>${achievement.description}</small></span>
      <span class="achievement-state">${unlocked ? "Earned" : `${achievement.threshold} topics`}</span>
    </article>`;
  }).join("");
}

function displayName(user = state.user) {
  return user?.user_metadata?.display_name || user?.email?.split("@")[0] || "TechSphere member";
}

function isConfigured() {
  return Boolean(window.supabase)
    && Boolean(supabaseConfig?.supabaseUrl)
    && Boolean(supabaseConfig?.supabaseAnonKey);
}

async function loadSupabaseConfig() {
  const { hostname, port, protocol } = location;
  const isLocalPreview = ["localhost", "127.0.0.1"].includes(hostname) && port !== "3000";
  const apiUrl = isLocalPreview ? `${protocol}//${hostname}:3000/api/config` : "/api/config";
  const response = await fetch(apiUrl);
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("The config request reached a web page instead of the TechSphere API. Start the backend and open the site on http://localhost:3000.");
  }
  const config = await response.json();
  if (!response.ok) throw new Error(config.error || "Could not load Supabase configuration.");
  if (typeof config.supabaseUrl !== "string" || typeof config.supabaseAnonKey !== "string"
    || !/^https?:\/\//.test(config.supabaseUrl) || config.supabaseAnonKey.length < 20) {
    throw new Error("The server returned invalid Supabase public configuration.");
  }
  supabaseConfig = config;
}

function openAuth(mode = "signin", message = "") {
  const dialog = $("#auth-dialog");
  if (!dialog) return;
  const signup = mode === "signup";
  $("#auth-title").textContent = signup ? "Create your TechSphere account" : "Welcome back";
  $("#auth-description").textContent = signup
    ? "Join the community and start learning."
    : "Sign in to continue where you left off.";
  $("#auth-submit").textContent = signup ? "Create account" : "Sign in";
  $("#auth-toggle-prompt").textContent = signup ? "Already have an account?" : "New to TechSphere?";
  $("#auth-toggle").textContent = signup ? "Sign in" : "Create an account";
  $("#auth-form").dataset.mode = mode;
  status("#auth-message", message || (isConfigured() ? "" : "Configure SUPABASE_URL and SUPABASE_ANON_KEY in backend/.env to enable authentication."), !isConfigured());
  if (!message && isConfigured()) $("#auth-message").textContent = "";
  dialog.showModal();
}

function updateAuthUi() {
  const trigger = $("#auth-trigger");
  if (trigger) trigger.textContent = state.user ? displayName() : "Login";
  const homeTrigger = $("#home-login-trigger");
  if (homeTrigger) homeTrigger.textContent = state.user ? "Go to dashboard" : "Log in";
  $$(".user-only").forEach((element) => element.classList.toggle("hidden", !state.user));
  if ($("#dashboard-title") && state.user) {
    $("#dashboard-title").textContent = `Welcome, ${displayName()}`;
  }
}

async function loadCourses() {
  if (!$("#course-grid")) return;
  if (!state.supabase) {
    state.courses = SAMPLE_COURSES;
    state.coursesAreDemo = true;
    state.courseFallbackMessage = "Showing sample tutorials. Connect Supabase and run supabase/schema.sql to enable account-based enrollment.";
    renderCourses();
    return;
  }
  status("#course-status", "Loading tutorials…");
  try {
    const { data, error } = await state.supabase.from("courses")
      .select("id, title, description, category, level, duration_minutes")
      .eq("published", true).order("created_at", { ascending: true });
    if (error) throw error;
    if (!data?.length) {
      state.courses = SAMPLE_COURSES;
      state.coursesAreDemo = true;
      state.courseFallbackMessage = "No published courses were found. Showing sample tutorials; publish courses in Supabase to enable enrollment.";
      renderCourses();
      return;
    }
    state.courses = data;
    state.coursesAreDemo = false;
    state.courseFallbackMessage = "";
    renderCourses();
  } catch (error) {
    console.error("Could not load tutorials:", error);
    state.courses = SAMPLE_COURSES;
    state.coursesAreDemo = true;
    state.courseFallbackMessage = "Supabase courses could not be loaded. Check the project URL, courses table, and read policies. Showing sample tutorials.";
    renderCourses();
  }
}

function renderCourses() {
  const grid = $("#course-grid");
  if (!grid) return;
  const search = ($("#course-search")?.value || "").trim().toLowerCase();
  const matches = state.courses.filter((course) =>
    `${course.title} ${course.description} ${course.category} ${course.level}`.toLowerCase().includes(search)
    && (!state.filter || `${course.title} ${course.category}`.toLowerCase().includes(state.filter.toLowerCase()))
  );
  grid.innerHTML = matches.map((course, index) => `
    <article class="course-card ${["mint", "peach", "lavender", "blue"][index % 4]}">
      <div class="course-card-top"><span class="course-category">${escapeHtml(course.category)}</span><span aria-hidden="true">↗</span></div>
      <div class="course-glyph" aria-hidden="true">${["⌘", "◈", "⌬", "✳"][index % 4]}</div>
      <h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description)}</p>
      <div class="course-meta"><span>${escapeHtml(course.level)}</span><span>${Math.ceil(course.duration_minutes / 60)}h learning</span></div>
      ${course.demo ? `<a class="enroll-button course-start-link" href="${TOPIC_PAGES[course.topic]}">Explore topic →</a>` : `<button class="enroll-button" type="button" data-enroll="${escapeHtml(course.id)}">Enroll in course →</button><p class="form-status" role="status"></p>`}
    </article>`).join("");
  if (!matches.length) status("#course-status", state.courses.length ? "No tutorials match your search." : "No published tutorials are available yet.");
  else if (state.coursesAreDemo) status("#course-status", state.courseFallbackMessage);
  else $("#course-status")?.classList.add("hidden");
  $$(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.courseFilter === state.filter));
}

async function enroll(courseId, button) {
  if (!state.supabase) {
    status(button.nextElementSibling, "Connect Supabase before enrolling.", true);
    return;
  }
  if (!state.user) {
    openAuth("signin", "Sign in to enroll in a course.");
    return;
  }
  button.disabled = true;
  try {
    const { error } = await state.supabase.from("enrollments").insert({
      user_id: state.user.id,
      course_id: courseId
    });
    if (error?.code === "23505") {
      status(button.nextElementSibling, "You are already enrolled.");
    } else if (error) {
      throw error;
    } else {
      status(button.nextElementSibling, "Enrolled. Your course is in the dashboard.");
      await loadDashboard();
    }
  } catch (error) {
    console.error("Could not enroll:", error);
    status(button.nextElementSibling, error.message || "Could not enroll in this course.", true);
  } finally {
    button.disabled = false;
  }
}

function articleQuizMarkup(article) {
  if (!article.quiz) return "";
  const formId = `quiz-${article.id}`;
  const options = article.quiz.options.map(([value, label], index) => `
    <label class="challenge-option">
      <input type="radio" name="answer" value="${escapeHtml(value)}" ${index === 0 ? "required" : ""}>
      <span>${escapeHtml(label)}</span>
    </label>`).join("");
  return `<div class="article-quiz">
    <button class="article-quiz-toggle" type="button" data-article-quiz-toggle="${escapeHtml(formId)}" aria-controls="${escapeHtml(formId)}" aria-expanded="false">Take this article’s quiz →</button>
    <form class="challenge-card article-quiz-form" id="${escapeHtml(formId)}" data-quiz-id="${escapeHtml(article.id)}" data-correct-answer="${escapeHtml(article.quiz.answer)}" data-explanation="${escapeHtml(article.quiz.explanation)}" hidden>
      <fieldset><legend>${escapeHtml(article.quiz.question)}</legend>${options}</fieldset>
      <button class="button button-primary" type="submit">Check answer</button>
      <p class="form-status article-quiz-feedback" role="status" aria-live="polite"></p>
    </form>
  </div>`;
}

function articleMarkup(article) {
  const likeCount = state.likes.filter((like) => like.article_id === article.id).length;
  const liked = state.user && state.likes.some((like) => like.article_id === article.id && like.user_id === state.user.id);
  const bookmarked = state.bookmarks.has(article.id);
  const minutes = Math.max(1, Math.ceil(article.body.trim().split(/\s+/).length / 220));
  const isRead = article.demo && readArticleReadProgress().has(article.id);
  const savedForLater = article.demo && readSampleReadingList().has(article.id);
  const actions = article.demo ? `<div class="article-actions">
      <button class="article-action" type="button" data-save-reading-list="${escapeHtml(article.id)}" aria-pressed="${savedForLater}">${savedForLater ? "Saved for later" : "Save for later"}</button>
      <button class="article-action" type="button" data-mark-read="${escapeHtml(article.id)}" aria-pressed="${isRead}">${isRead ? "✓ Read" : "Mark as read"}</button>
    </div>` : `<div class="article-actions">
      <button class="article-action" type="button" data-like="${escapeHtml(article.id)}" aria-pressed="${Boolean(liked)}">${liked ? "♥ Liked" : "♡ Like"} (${likeCount})</button>
      <button class="article-action" type="button" data-bookmark="${escapeHtml(article.id)}" aria-pressed="${bookmarked}">${bookmarked ? "Saved" : "Bookmark"}</button>
      <button class="article-action" type="button" data-share="${escapeHtml(article.id)}">Share</button>
    </div>`;
  return `<article class="published-article" id="article-${escapeHtml(article.id)}">
    <span class="editorial-label">${article.demo ? "SAMPLE GUIDE · " : ""}${escapeHtml(article.category)} · ${minutes} MIN READ</span>
    <h3>${escapeHtml(article.title)}</h3><p>${escapeHtml(article.description)}</p>
    <div class="published-by">By ${escapeHtml(article.author_name || "TechSphere member")}</div>
    <details><summary>Read article</summary><div class="article-body">${escapeHtml(article.body).replace(/\r?\n/g, "<br>")}${articleQuizMarkup(article)}</div></details>
    ${actions}
  </article>`;
}

async function loadArticles() {
  if (!$("#article-list")) return;
  const category = new URLSearchParams(location.search).get("category") || document.body.dataset.category;
  if (category && $("#category-title")) {
    $("#category-title").innerHTML = `Articles in <span>${escapeHtml(category)}.</span>`;
  }
  if (!state.supabase) {
    state.articles = SAMPLE_ARTICLES.filter((article) => !category || article.category === category);
    renderArticleList();
    return;
  }
  status("#article-status", "Loading articles…");
  try {
    let query = state.supabase.from("articles")
      .select("id, author_id, author_name, title, description, body, category, status, published_at")
      .eq("status", "published").order("published_at", { ascending: false });
    if (category) {
      query = query.eq("category", category);
    }
    const [{ data, error }, { data: likes, error: likesError }] = await Promise.all([
      query,
      state.supabase.from("article_likes").select("article_id, user_id")
    ]);
    if (error) throw error;
    if (likesError) throw likesError;
    state.articles = data?.length
      ? data
      : SAMPLE_ARTICLES.filter((article) => !category || article.category === category);
    state.likes = likes || [];
    renderArticleList();
  } catch (error) {
    console.error("Could not load articles:", error);
    status("#article-status", "Could not load articles. Check the Supabase schema and RLS policies.", true);
  }
}

async function loadArticleLikes() {
  if (!state.supabase) return;
  const { data, error } = await state.supabase.from("article_likes").select("article_id, user_id");
  if (error) throw error;
  state.likes = data || [];
}

function renderArticleList() {
  const list = $("#article-list");
  if (!list) return;
  list.innerHTML = state.articles.map(articleMarkup).join("");
  if (state.articles.length) $("#article-status")?.classList.add("hidden");
  else status("#article-status", "No published articles in this category yet.");
}

async function loadBookmarks() {
  const list = $("#bookmarks-list");
  if (!state.supabase || !state.user) {
    state.bookmarks.clear();
    if (list) status("#bookmarks-status", "Sign in to load your bookmarks.");
    return;
  }
  if (list) status("#bookmarks-status", "Loading bookmarks…");
  try {
    await loadArticleLikes();
    const { data, error } = await state.supabase.from("bookmarks")
      .select("article_id, articles(id, author_id, author_name, title, description, body, category, status, published_at)")
      .eq("user_id", state.user.id).order("created_at", { ascending: false });
    if (error) throw error;
    const saved = (data || []).map((row) => Array.isArray(row.articles) ? row.articles[0] : row.articles).filter(Boolean);
    state.bookmarks = new Set(saved.map((article) => article.id));
    if (list) {
      list.innerHTML = saved.map(articleMarkup).join("");
      if (saved.length) $("#bookmarks-status").classList.add("hidden");
      else status("#bookmarks-status", "You have not bookmarked any articles yet.");
    }
  } catch (error) {
    console.error("Could not load bookmarks:", error);
    if (list) status("#bookmarks-status", "Could not load bookmarks. Check the Supabase schema and RLS policies.", true);
  }
}

async function handleArticleAction(event) {
  const button = event.target.closest("[data-like], [data-bookmark], [data-share]");
  if (!button) return;
  const id = button.dataset.like || button.dataset.bookmark || button.dataset.share;
  if (button.dataset.share) {
    const url = new URL(location.href);
    url.hash = `article-${id}`;
    try {
      if (navigator.share) await navigator.share({ title: "TechSphere article", url: url.toString() });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url.toString());
        status("#article-status", "Article link copied.");
      } else throw new Error("Sharing is not supported in this browser.");
    } catch (error) {
      if (error.name !== "AbortError") status("#article-status", "Could not share this article in this browser.", true);
    }
    return;
  }
  if (!state.user || !state.supabase) {
    openAuth("signin", "Sign in to like or bookmark articles.");
    return;
  }
  try {
    if (button.dataset.like) {
      const exists = state.likes.some((like) => like.article_id === id && like.user_id === state.user.id);
      const response = exists
        ? await state.supabase.from("article_likes").delete().eq("article_id", id).eq("user_id", state.user.id)
        : await state.supabase.from("article_likes").insert({ article_id: id, user_id: state.user.id });
      if (response.error) throw response.error;
      await Promise.all([loadArticles(), loadBookmarks()]);
    } else {
      const exists = state.bookmarks.has(id);
      const response = exists
        ? await state.supabase.from("bookmarks").delete().eq("article_id", id).eq("user_id", state.user.id)
        : await state.supabase.from("bookmarks").insert({ article_id: id, user_id: state.user.id });
      if (response.error) throw response.error;
      await loadBookmarks();
      await loadArticles();
    }
  } catch (error) {
    console.error("Could not update article:", error);
    status("#article-status", error.message || "Could not update this article.", true);
  }
}

function handleArticleListClick(event) {
  const saveButton = event.target.closest("[data-save-reading-list]");
  if (saveButton) {
    const shouldSave = saveButton.getAttribute("aria-pressed") !== "true";
    if (!updateSampleReadingList(saveButton.dataset.saveReadingList, shouldSave)) {
      status("#article-status", "Could not update your reading list in this browser.", true);
      return;
    }
    saveButton.setAttribute("aria-pressed", String(shouldSave));
    saveButton.textContent = shouldSave ? "Saved for later" : "Save for later";
    status("#article-status", shouldSave ? "Guide saved to your reading list." : "Guide removed from your reading list.");
    return;
  }
  const readButton = event.target.closest("[data-mark-read]");
  if (readButton) {
    const isRead = readButton.getAttribute("aria-pressed") !== "true";
    if (!updateArticleReadProgress(readButton.dataset.markRead, isRead)) {
      status("#article-status", "Could not save reading progress in this browser.", true);
      return;
    }
    readButton.setAttribute("aria-pressed", String(isRead));
    readButton.textContent = isRead ? "✓ Read" : "Mark as read";
    status("#article-status", isRead ? "Guide marked as read." : "Guide marked as unread.");
    return;
  }
  const toggle = event.target.closest("[data-article-quiz-toggle]");
  if (toggle) {
    const form = document.getElementById(toggle.dataset.articleQuizToggle);
    if (!form) {
      console.error("Could not find the quiz for this article.");
      return;
    }
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    form.hidden = expanded;
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.textContent = expanded ? "Take this article’s quiz →" : "Hide quiz ↑";
    return;
  }
  void handleArticleAction(event);
}

function handleReadingListClick(event) {
  const removeButton = event.target.closest("[data-remove-reading-list]");
  if (!removeButton) return;
  if (!updateSampleReadingList(removeButton.dataset.removeReadingList, false)) {
    status("#reading-list-status", "Could not update your reading list in this browser.", true);
  }
}

function handleArticleQuizSubmit(event) {
  const form = event.target.closest(".article-quiz-form");
  if (!form) return;
  event.preventDefault();
  const selected = new FormData(form).get("answer");
  const correct = selected === form.dataset.correctAnswer;
  const progressSaved = saveArticleQuizProgress(form.dataset.quizId, correct ? 1 : 0, 1);
  const feedback = correct
    ? `Correct! ${form.dataset.explanation}`
    : `Not quite. ${form.dataset.explanation}`;
  status($(".article-quiz-feedback", form), `${feedback} ${progressSaved ? "Progress saved on this browser." : "Progress could not be saved."}`, !correct || !progressSaved);
}

async function saveArticle(articleStatus) {
  const form = $("#article-form");
  if (!state.supabase) {
    status("#article-form-status", "Connect Supabase and install the schema before saving articles.", true);
    return;
  }
  if (!state.user) {
    openAuth("signin", "Sign in to publish articles or save drafts.");
    return;
  }
  const body = $("#article-body").value.trim();
  const title = $("#article-title").value.trim();
  if (title.length < 5 || !body || (articleStatus === "published" && body.length < 40)) {
    status("#article-form-status", articleStatus === "published"
      ? "Add a title and at least 40 characters of article content."
      : "Add a title and some article content before saving a draft.", true);
    return;
  }
  const now = new Date().toISOString();
  const payload = {
    author_id: state.user.id,
    author_name: displayName(),
    title,
    description: body.replace(/\s+/g, " ").slice(0, 180),
    body,
    category: $("#article-category").value,
    status: articleStatus,
    updated_at: now,
    published_at: articleStatus === "published" ? now : null
  };
  try {
    const editingId = new URLSearchParams(location.search).get("edit");
    const result = editingId
      ? await state.supabase.from("articles").update(payload).eq("id", editingId).eq("author_id", state.user.id).select("id").single()
      : await state.supabase.from("articles").insert(payload);
    if (result.error) throw result.error;
    form.reset();
    status("#article-form-status", articleStatus === "draft" ? "Draft saved." : "Article published.");
    if (editingId) history.replaceState(null, "", "write.html");
  } catch (error) {
    console.error("Could not save article:", error);
    status("#article-form-status", error.message || "Could not save your article.", true);
  }
}

async function loadDashboard() {
  if (!state.supabase || !state.user) {
    status("#dashboard-status", "Sign in to load your dashboard.");
    return;
  }
  if ($("#enrollment-list")) {
    status("#dashboard-status", "Loading your dashboard…");
    try {
      const { data, error } = await state.supabase.from("enrollments")
        .select("id, progress_percent, courses(title, category)")
        .eq("user_id", state.user.id).order("created_at", { ascending: false });
      if (error) throw error;
      $("#enrollment-list").innerHTML = (data || []).map((row) => {
        const course = Array.isArray(row.courses) ? row.courses[0] : row.courses;
        const progress = Math.max(0, Math.min(100, Number(row.progress_percent) || 0));
        return `<article class="enrollment-card"><div><span class="course-category">${escapeHtml(course?.category || "COURSE")}</span><h3>${escapeHtml(course?.title || "Course")}</h3></div><div class="enrollment-progress"><span>${progress}% complete</span><div class="progress-track"><span style="width:${progress}%"></span></div></div></article>`;
      }).join("");
      status("#dashboard-status", data?.length ? "" : "No enrollments yet. Explore tutorials to get started.");
      if (data?.length) $("#dashboard-status").classList.add("hidden");
    } catch (error) {
      status("#dashboard-status", "Could not load enrollments. Check Supabase policies.", true);
    }
  }
  if ($("#my-articles-list")) await loadMyArticles();
}

async function loadMyArticles() {
  if (!state.supabase || !state.user) return status("#my-articles-status", "Sign in to load your articles.");
  status("#my-articles-status", "Loading your articles…");
  try {
    const { data, error } = await state.supabase.from("articles")
      .select("id, title, description, category, status")
      .eq("author_id", state.user.id).order("updated_at", { ascending: false });
    if (error) throw error;
    $("#my-articles-list").innerHTML = (data || []).map((article) => `
      <article class="published-article"><span class="editorial-label">${escapeHtml(article.status)} · ${escapeHtml(article.category)}</span>
      <h3>${escapeHtml(article.title)}</h3><p>${escapeHtml(article.description)}</p>
      <div class="article-actions">
        <a class="article-action" href="write.html?edit=${encodeURIComponent(article.id)}">Edit</a>
        ${article.status === "draft" ? `<button class="article-action" data-publish="${escapeHtml(article.id)}" type="button">Publish</button>` : ""}
        <button class="article-action" data-delete-article="${escapeHtml(article.id)}" type="button">Delete</button>
      </div></article>`).join("");
    if (data?.length) $("#my-articles-status").classList.add("hidden");
    else status("#my-articles-status", "You have not written any articles yet.");
  } catch (error) {
    status("#my-articles-status", "Could not load your articles. Check Supabase policies.", true);
  }
}

async function loadArticleForEdit(articleId) {
  if (!state.supabase || !state.user || !$("#article-form")) return;
  try {
    const { data, error } = await state.supabase.from("articles")
      .select("id, author_id, title, category, body")
      .eq("id", articleId).single();
    if (error) throw error;
    if (data.author_id !== state.user.id) throw new Error("You can only edit your own articles.");
    $("#article-title").value = data.title;
    $("#article-category").value = data.category;
    $("#article-body").value = data.body;
  } catch (error) {
    status("#article-form-status", error.message || "Could not load the article.", true);
  }
}

async function loadCommunity() {
  if (!$("#community-list")) return;
  if (!state.supabase) return status("#community-status", "Connect Supabase and install the schema to load discussions.", true);
  status("#community-status", "Loading discussions…");
  try {
    const { data, error } = await state.supabase.from("discussions")
      .select("id, author_id, author_name, body, created_at").order("created_at", { ascending: false }).limit(30);
    if (error) throw error;
    $("#community-list").innerHTML = (data || []).map((post) => `
      <article class="published-article"><div class="published-by">${escapeHtml(post.author_name)} · ${new Date(post.created_at).toLocaleDateString()}</div>
      <p>${escapeHtml(post.body).replace(/\r?\n/g, "<br>")}</p>
      ${state.user?.id === post.author_id ? `<button class="article-action" data-delete-discussion="${escapeHtml(post.id)}" type="button">Delete</button>` : ""}
      </article>`).join("");
    if (data?.length) $("#community-status").classList.add("hidden");
    else status("#community-status", "No discussions yet. Start the conversation.");
  } catch (error) {
    status("#community-status", "Could not load discussions. Check Supabase policies.", true);
  }
}

function setTheme(dark) {
  document.body.classList.toggle("dark-theme", dark);
  const button = $("#theme-toggle");
  if (button) {
    button.textContent = dark ? "☼" : "◐";
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  try { localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light"); } catch (error) {
    console.warn("Could not persist theme preference:", error);
  }
}

function renderShell() {
  const page = location.pathname.split("/").pop() || "index.html";
  const links = [
    ["Home", "index.html"],
    ["About", "about.html"],
    ["Explore", "explore.html"],
    ["Tutorials", "tutorials.html"],
    ["Coding", "coding.html"],
    ["Community", "community.html"]
  ];
  const header = $("#site-header");
  if (header) {
    header.innerHTML = `
      <div class="topbar">
        <a class="brand" href="index.html" aria-label="TechSphere home"><span class="brand-mark">&lt;/&gt;</span><span>TechSphere</span></a>
        <nav class="nav-links" id="main-navigation" aria-label="Main navigation">
          ${links.map(([label, href]) => `<a href="${href}" ${page === href ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
        </nav>
        <button class="mobile-nav-toggle" id="mobile-nav-toggle" type="button" aria-label="Open navigation" aria-controls="main-navigation" aria-expanded="false">☰</button>
        <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to dark theme" title="Toggle color theme">◐</button>
        <div class="auth-actions">
          <button class="button button-outline" id="auth-trigger" type="button">Login</button>
          <button class="button button-primary auth-open" data-auth-mode="signup" type="button">Sign up</button>
        </div>
      </div>`;
  }
  const footer = $("#site-footer");
  if (footer) footer.innerHTML = `
    <div class="footer"><a class="brand" href="index.html"><span class="brand-mark">&lt;/&gt;</span><span>TechSphere</span></a>
      <span>Learn. Code. Create. Share.</span><span><a href="tutorials.html">Tutorials</a> · <a href="community.html">Community</a></span><span>© 2026 TechSphere</span>
    </div>`;
  const dialogRoot = $("#dialog-root");
  if (dialogRoot) dialogRoot.innerHTML = `
    <dialog class="auth-dialog" id="auth-dialog" aria-labelledby="auth-title">
      <button class="dialog-close" id="dialog-close" type="button" aria-label="Close dialog">×</button>
      <div class="eyebrow">WELCOME TO TECHSPHERE</div><h2 id="auth-title">Welcome back</h2><p id="auth-description">Sign in to continue where you left off.</p>
      <form id="auth-form" data-mode="signin">
        <label for="auth-email">Email address</label><input id="auth-email" type="email" autocomplete="email" required placeholder="you@example.com">
        <label for="auth-password">Password</label><input id="auth-password" type="password" autocomplete="current-password" minlength="6" required placeholder="At least 6 characters">
        <button class="button button-primary auth-submit" id="auth-submit" type="submit">Sign in</button>
      </form>
      <button class="forgot-password" id="forgot-password" type="button">Forgot password?</button>
      <p id="auth-message" class="auth-message" role="status"></p><p class="auth-toggle"><span id="auth-toggle-prompt">New to TechSphere?</span> <button id="auth-toggle" type="button">Create an account</button></p>
    </dialog>`;
}

async function initializePage() {
  renderShell();
  try { setTheme(localStorage.getItem(THEME_STORAGE_KEY) !== "light"); } catch { setTheme(true); }
  renderArticleQuizProgress();
  renderSampleReadingList();
  renderCodingChallengeProgress();

  const menuButton = $("#mobile-nav-toggle");
  const header = $(".topbar");
  menuButton?.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    menuButton.textContent = expanded ? "☰" : "×";
    header?.classList.toggle("nav-open", !expanded);
  });
  $$("#main-navigation a").forEach((link) => link.addEventListener("click", () => {
    header?.classList.remove("nav-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    if (menuButton) menuButton.textContent = "☰";
  }));
  $("#theme-toggle")?.addEventListener("click", () => setTheme(!document.body.classList.contains("dark-theme")));
  initializeCodingChallenges();

  $$(".auth-open").forEach((button) => button.addEventListener("click", () => openAuth(button.dataset.authMode || "signin")));
  $("#auth-trigger")?.addEventListener("click", () => state.user ? location.assign("dashboard.html") : openAuth());
  $("#home-login-trigger")?.addEventListener("click", () => state.user ? location.assign("dashboard.html") : openAuth());
  $("#dialog-close")?.addEventListener("click", () => $("#auth-dialog")?.close());
  $("#auth-dialog")?.addEventListener("click", (event) => {
    if (event.target === $("#auth-dialog")) $("#auth-dialog").close();
  });
  $("#auth-toggle")?.addEventListener("click", () => openAuth($("#auth-form").dataset.mode === "signup" ? "signin" : "signup"));

  $("#auth-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!state.supabase) return status("#auth-message", "Configure Supabase in backend/.env and start the server to enable sign-in.", true);
    const button = $("#auth-submit");
    button.disabled = true;
    try {
      const email = $("#auth-email").value.trim();
      const password = $("#auth-password").value;
      const result = $("#auth-form").dataset.mode === "signup"
        ? await state.supabase.auth.signUp({ email, password })
        : await state.supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if ($("#auth-form").dataset.mode === "signup" && !result.data.session) {
        status("#auth-message", "Account created. Confirm your email, then sign in.");
      } else {
        $("#auth-dialog").close();
      }
    } catch (error) {
      status("#auth-message", error.message || "Authentication failed.", true);
    } finally { button.disabled = false; }
  });
  $("#forgot-password")?.addEventListener("click", async () => {
    if (!state.supabase) return status("#auth-message", "Configure Supabase to enable password reset.", true);
    const email = $("#auth-email").value.trim();
    if (!email) return status("#auth-message", "Enter your email address first.", true);
    const { error } = await state.supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/dashboard.html` });
    status("#auth-message", error ? error.message : "If this email has an account, password reset instructions are on the way.", Boolean(error));
  });
  $("#sign-out")?.addEventListener("click", async () => {
    if (!state.supabase) return status("#dashboard-status", "Configure Supabase before signing out.", true);
    const { error } = await state.supabase.auth.signOut();
    if (error) status("#dashboard-status", error.message, true);
    else location.assign("index.html");
  });

  $("#course-search")?.addEventListener("input", renderCourses);
  $$(".filter-chip").forEach((chip) => chip.addEventListener("click", () => {
    state.filter = chip.dataset.courseFilter || "";
    renderCourses();
  }));
  $("#course-grid")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-enroll]");
    if (button) void enroll(button.dataset.enroll, button);
  });
  $("#article-list")?.addEventListener("click", handleArticleListClick);
  $("#bookmarks-list")?.addEventListener("click", handleArticleListClick);
  $("#reading-list")?.addEventListener("click", handleReadingListClick);
  $("#article-list")?.addEventListener("submit", handleArticleQuizSubmit);
  $("#bookmarks-list")?.addEventListener("submit", handleArticleQuizSubmit);
  $("#article-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    void saveArticle("published");
  });
  $("#save-draft")?.addEventListener("click", () => void saveArticle("draft"));
  $("#community-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!state.supabase || !state.user) return openAuth("signin", "Sign in to post to the community.");
    try {
      const { error } = await state.supabase.from("discussions").insert({
        author_id: state.user.id,
        author_name: displayName(),
        body: $("#community-message").value.trim()
      });
      if (error) throw error;
      event.currentTarget.reset();
      status("#community-form-status", "Discussion posted.");
      await loadCommunity();
    } catch (error) { status("#community-form-status", error.message || "Could not post discussion.", true); }
  });
  $("#community-list")?.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-delete-discussion]");
    if (!button || !state.supabase || !state.user) return;
    if (!confirm("Delete this discussion?")) return;
    const { error } = await state.supabase.from("discussions").delete()
      .eq("id", button.dataset.deleteDiscussion).eq("author_id", state.user.id);
    if (error) status("#community-status", error.message, true);
    else await loadCommunity();
  });
  $("#my-articles-list")?.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-delete-article], [data-publish]");
    if (!button || !state.supabase || !state.user) return;
    if (button.dataset.deleteArticle && !confirm("Delete this article permanently?")) return;
    const query = state.supabase.from("articles");
    const response = button.dataset.deleteArticle
      ? await query.delete().eq("id", button.dataset.deleteArticle).eq("author_id", state.user.id)
      : await query.update({ status: "published", published_at: new Date().toISOString(), updated_at: new Date().toISOString() })
        .eq("id", button.dataset.publish).eq("author_id", state.user.id);
    if (response.error) status("#my-articles-status", response.error.message, true);
    else await loadMyArticles();
  });
  $("#newsletter-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    button.disabled = true;
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: $("#newsletter-email").value.trim() })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Newsletter signup failed.");
      status("#newsletter-status", result.message);
      event.currentTarget.reset();
    } catch (error) {
      status("#newsletter-status", error.message === "Failed to fetch"
        ? "Run the TechSphere backend and configure Supabase before subscribing."
        : error.message, true);
    } finally { button.disabled = false; }
  });
  const articleQuiz = $("#article-quiz-form");
  articleQuiz?.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = new FormData(articleQuiz);
    const questions = [
      { key: "q1", correct: "&", explanation: "Q1: & gets the address of a variable." },
      { key: "q2", correct: "parallel", explanation: "Q2: Promise.all waits for multiple promises together." },
      { key: "q3", correct: "storage", explanation: "Q3: Indexes use storage and add work to inserts and updates." }
    ];
    const missed = questions.filter((question) => answers.get(question.key) !== question.correct);
    const score = questions.length - missed.length;
    const feedback = score === questions.length
      ? `Perfect score: ${score}/${questions.length}. Great work!`
      : `${score}/${questions.length} correct. Review: ${missed.map((question) => question.explanation).join(" ")}`;
    status("#article-quiz-feedback", feedback);
  });
  articleQuiz?.addEventListener("reset", () => {
    const feedback = $("#article-quiz-feedback");
    if (!feedback) return;
    feedback.textContent = "";
    feedback.classList.remove("error-message");
    feedback.classList.add("hidden");
  });
  $("#run-code")?.addEventListener("click", () => {
    const csp = "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:\">";
    $("#editor-preview").srcdoc = `<!doctype html><html><head>${csp}</head><body>${$("#editor-code").value}</body></html>`;
    status("#editor-status", "Preview updated in the restricted browser sandbox.");
  });
  const editor = $("#editor-code");
  const initialCode = editor?.value || "";
  $("#clear-code")?.addEventListener("click", () => {
    editor.value = "";
    status("#editor-status", "Editor cleared. Run preview to update the sandbox.");
  });
  $("#reset-code")?.addEventListener("click", () => {
    editor.value = initialCode;
    status("#editor-status", "Example restored. Run preview to update the sandbox.");
  });

  try {
    await loadSupabaseConfig();
  } catch (error) {
    console.error("Could not load Supabase configuration:", error);
    supabaseConfigError = error instanceof TypeError
      ? "Cannot reach the TechSphere backend. In PowerShell, run npm.cmd start from the backend folder."
      : error.message;
    if (supabaseConfigError.includes("public configuration is not set")) {
      supabaseConfigError += " Add SUPABASE_URL and SUPABASE_ANON_KEY to backend/.env, then restart the server.";
    }
  }

  if (isConfigured()) {
    state.supabase = window.supabase.createClient(supabaseConfig.supabaseUrl, supabaseConfig.supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      }
    });
    state.supabase.auth.getSession().then(async ({ data, error }) => {
      if (error) throw error;
      state.user = data.session?.user || null;
      updateAuthUi();
      const editingId = new URLSearchParams(location.search).get("edit");
      if (editingId && state.user) await loadArticleForEdit(editingId);
      else if (editingId) status("#article-form-status", "Sign in to edit this article.", true);
      return Promise.all([loadCourses(), loadBookmarks(), loadCommunity(), loadDashboard()])
        .then(() => loadArticles());
    }).catch((error) => {
      console.error("Could not initialize Supabase:", error);
      status("#course-status", "Could not connect to Supabase. Check the project URL and public anon key.", true);
    });
    state.supabase.auth.onAuthStateChange((_event, session) => {
      state.user = session?.user || null;
      state.bookmarks.clear();
      updateAuthUi();
      void Promise.all([loadBookmarks(), loadCommunity(), loadDashboard()]).then(() => loadArticles());
    });
  } else {
    updateAuthUi();
    await Promise.all([loadCourses(), loadArticles(), loadCommunity()]);
    status("#course-status", supabaseConfigError || "Supabase's browser library did not load. Check your internet connection and reload the page.", true);
  }
}

document.addEventListener("DOMContentLoaded", initializePage, { once: true });
