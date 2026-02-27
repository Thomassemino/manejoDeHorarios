const express = require("express");
const app = express();
const cors = require("cors");
const mongooseConnection = require("./helpers/mongoose-connection");
const appRoutes = require("./routes");

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

app.use((req, _, next) => {
    console.log("[TRACE]", req.method, req.originalUrl, req.headers.authorization || "no-auth", JSON.stringify(req.body));
    next();
});

app.use(cors({ origin: true, credentials: true }));

app.get("/health", (_, res) => {
    res.json({
        ok: true,
        now: new Date(),
        env: process.env,
        memory: process.memoryUsage()
    });
});

mongooseConnection();

app.use("/api", appRoutes);

app.use((err, req, res, _next) => {
    console.error("Unhandled error:", err);
    res.status(200).send({
        ok: false,
        error: err.message,
        stack: err.stack,
        request: {
            headers: req.headers,
            body: req.body
        }
    });
});

app.use((req, res) => {
    res.status(404).send({
        message: "loco te estas metiendo donde no debes",
        method: req.method,
        path: req.path,
        availableHint: "/api/empleado/todos"
    });
});

app.listen(5000, "0.0.0.0", () => {
    console.log("Server is listening on port 5000");
});
