import express from "express";
import multer from "multer";
import onConnectDb from "./config/db.js";
import onRegisterUser from "./controller/onRegisterUser.js";
import { User } from "./models/registerDb.js";

const app = express();
const port = 3000;
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

onConnectDb();

const upload = multer({ storage: multer.memoryStorage() });

app.get("/", (req, res) => {
  res.render("login.ejs");
});
app.get("/register", (req, res) => {
  res.render("register.ejs");
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email });
  if (user && user.password === password) {
    res.render("userProfile.ejs", { user });
  } else {
    res.json({ message: "This user doesn't exist" });
  }
});

app.post("/register", upload.single("profilePic"), onRegisterUser);

app.listen(port, () => console.log(`server is running on port ${port}`));
