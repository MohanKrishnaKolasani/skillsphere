const express = require("express");
require("dotenv").config();

const coursesRoutes = require("./routes/coursesRoutes");
const usersRoutes = require("./routes/usersRoutes");

const app = express();
app.use(express.json());
app.use("/api/courses", coursesRoutes);
app.use("/api/users", usersRoutes);

app.get("/status", (req, res) => {
    res.send("App is live");
});

module.exports = app;
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server is running successfully on port ${PORT}`);
    });
}