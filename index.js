const express = require("express");
const app = express();

const PORT = 3000;

console.log("Starting server");

// Middleware to read JSON data
app.use(express.json());

// User data array
let users = [];

// Custom middleware (runs on every request)
app.use((req, res, next) => {
    console.log("Request received at:", new Date().toLocaleString());
    console.log(req.method, req.url);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Server Running",
        time: new Date().toLocaleString()
    });
});


// ---------------- USERS ROUTES ----------------

// Get all users
app.get("/users", (req, res) => {
    res.json({
        message: "All users fetched successfully",
        users: users,
        time: new Date().toLocaleString()
    });
});

// Bonus: Get user by ID
app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const user = users[id];

    if (!user) {
        return res.json({
            message: "User not found",
            time: new Date().toLocaleString()
        });
    }

    res.json({
        message: "User found",
        user: user,
        time: new Date().toLocaleString()
    });
});

// Add new user
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    // Check missing fields
    if (!name || !email) {
        return res.json({
            message: "Name and email are required",
            time: new Date().toLocaleString()
        });
    }

    // Check duplicate email
    const emailExists = users.find(user => user.email === email);

    if (emailExists) {
        return res.json({
            message: "Email already exists",
            time: new Date().toLocaleString()
        });
    }

    const newUser = { name, email };
    users.push(newUser);

    res.json({
        message: "User added successfully",
        user: newUser,
        time: new Date().toLocaleString()
    });
});

// Delete user by ID
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (!users[id]) {
        return res.json({
            message: "User not found",
            time: new Date().toLocaleString()
        });
    }

    users.splice(id, 1);

    res.json({
        message: "User deleted successfully",
        time: new Date().toLocaleString()
    });
});


// ---------------- LOGIN ROUTE ----------------

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    // Check missing fields
    if (!email || !password) {
        return res.json({
            message: "All fields required",
            time: new Date().toLocaleString()
        });
    }

    // Hardcoded credentials
    if (email === "admin@gmail.com" && password === "1234") {
        return res.json({
            message: "Login Success",
            time: new Date().toLocaleString()
        });
    }

    res.json({
        message: "Invalid Credentials",
        time: new Date().toLocaleString()
    });
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});