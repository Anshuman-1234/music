import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
mongoose.connect("mongodb+srv://swainashutosh809_db_user:nRfDPDjDBUUUqlQg@cluster0.dlxffdu.mongodb.net/beatflow")

    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);

app.get("/", (req, res) => {
    res.redirect("/login");
});

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "register.html"));
});


app.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "dashboard.html"));
});

app.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
        return res.send("User already exists");
    }

    await new User({ name, email, password }).save();
    res.redirect("/login");
});

app.post("/login", async (req, res) => {
    console.log("LOGIN HIT:", req.body);

    const { email, password } = req.body;

    const user = await User.findOne({ email, password });
    if (!user) {
        return res.send("Invalid credentials");
    }
    res.redirect("/dashboard");
});

app.use((req, res) => {
    res.status(404).send("Page not found");
});
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
