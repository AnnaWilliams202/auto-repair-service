const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve CSS, images, and JavaScript files
app.use(express.static(path.join(__dirname, "public")));

// Homepage
app.get("/", (req, res) => {
    res.render("index");
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

app.get("/services", (req, res) => {
    res.render("services");
});

app.get("/request", (req, res) => {
    res.render("request");
});

app.get("/jobs", (req, res) => {
    res.render("jobs");
});

app.get("/confirmation", (req, res) => {
    res.render("confirmation");
});


app.use((req, res) => {
    res.status(404).render("404");
});



// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
