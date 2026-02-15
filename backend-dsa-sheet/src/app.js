const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/chapters", require("./routes/chapter.routes"));
app.use("/api/progress", require("./routes/progress.routes"));

module.exports = app;
