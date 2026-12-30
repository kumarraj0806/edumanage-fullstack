const express = require("express");
const path = require("node:path");
const fs = require("node:fs");
const crypto = require("node:crypto");
const db = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = Number(process.env.PORT || 5000);
const HOST = process.env.HOST || "127.0.0.1";
app.disable("x-powered-by");

const user = process.env.DEMO_USERNAME;
const password = process.env.DEMO_PASSWORD;
if (Boolean(user) !== Boolean(password)) {
    throw new Error("Set both DEMO_USERNAME and DEMO_PASSWORD or neither.");
}
if (user && password) {
    const expected = Buffer.from("Basic " + Buffer.from(user + ":" + password).toString("base64"));
    app.use((req, res, next) => {
        const supplied = Buffer.from(req.get("Authorization") || "");
        if (supplied.length === expected.length && crypto.timingSafeEqual(supplied, expected)) return next();
        res.set("WWW-Authenticate", 'Basic realm="EduManage demo"');
        res.status(401).send("Authentication required");
    });
}
app.use(express.json({ limit: "32kb" }));
app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
});

app.get("/api/health", async (req, res) => {
    try {
        await db.query("SELECT 1");
        res.json({ success: true, server: "Running", database: "Connected" });
    } catch {
        res.status(503).json({ success: false, server: "Running", database: "Disconnected" });
    }
});
app.use("/api/students", studentRoutes);
app.use("/api", (req, res) => res.status(404).json({ success: false, message: "API endpoint not found" }));

const dist = path.resolve(__dirname, "../frontend/dist");
if (fs.existsSync(path.join(dist, "index.html"))) {
    app.use(express.static(dist));
    app.get("/{*path}", (req, res) => res.sendFile(path.join(dist, "index.html")));
} else {
    app.get("/", (req, res) => res.json({
        success: true, message: "EduManage API is running. Build the frontend to serve the app here.",
        endpoints: { health: "/api/health", students: "/api/students" }
    }));
}
app.use(errorHandler);

async function startServer() {
    try {
        await db.query("SELECT 1");
        console.log("MySQL database connected successfully");
        const server = app.listen(PORT, HOST, () => {
            console.log(`EduManage available at http://${HOST === "0.0.0.0" ? "localhost" : HOST}:${PORT}`);
        });
        for (const signal of ["SIGINT", "SIGTERM"]) {
            process.once(signal, () => server.close(() => db.end().finally(() => process.exit(0))));
        }
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exitCode = 1;
        await db.end();
    }
}
if (require.main === module) startServer();
module.exports = app;
