//! RAW AND POLLUTED CRUD COPIED FROM 1ST VERSION OF INDEX.JS
//! WITHOUT MVC ARCHITECTURE
import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = 8000;

//! connect mongoose : mongoose.connect("url/database_name") - returns promise
mongoose
  .connect("mongodb://127.0.0.1:27017/mongo_restapi")
  .then(() => console.log("Mongodb connected"))
  .catch((err) => console.log("Mongo error", err));

//! mongodb : contains scheme where we define the structure of data
//! with schema - make models to implement crud operations

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    jobTitle: {
      type: String,
    },

    gender: {
      type: String,
    },
  },
  { timestamps: true }
);

//! make model = mongoose.model("modelname - any", pass schema)
const User = mongoose.model("user", userSchema);

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

//* routes for hybrid -- /api/...
// get all
app.get("/api/users", async (req, res) => {
  const dbUser = await User.find({});

  return res.json(dbUser);
});

// get single

app.get("/api/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404);
  // console.log(user);
  return res.json(user);
});

// post

app.post("/api/users", async (req, res) => {
  const body = req.body;
  // console.log(body);

  const result = await User.create({
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    gender: body.gender,
    jobTitle: body.job_title,
  });

  console.log(result);
  return res.status(201).json({ msg: "user created successfully" });
});

// delete
app.delete("/api/users/:id", async (req, res) => {
  const id = req.params.id;

  const deleteduser = await User.findByIdAndDelete(id);
  return res.json({ message: "deleted successfully", deleteduser });
});

// Patch

app.patch("/api/users/:id", async (req, res) => {
  const id = req.params.id;
  const updates = req.body;
  console.log(updates);

  if (!updates)
    return res.status(400).json({ message: "give fields to update" });
  else updates.lastName = updates.last_name;

  await User.findByIdAndUpdate(id, updates, { new: true });

  return res.json({ message: "User updated successfully" });
});

// listen
app.listen(PORT, () => console.log(`Server Started at ${PORT} Port No.`));
