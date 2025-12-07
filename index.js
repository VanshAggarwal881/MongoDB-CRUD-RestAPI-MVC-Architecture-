import express from "express";
import mongoose from "mongoose";
import { router } from "./routes/user.js";

const app = express();
const PORT = 8000;

//! connect mongoose : mongoose.connect("url/database_name") - returns promise
mongoose
  .connect("mongodb://127.0.0.1:27017/mongo_restapi")
  .then(() => console.log("Mongodb connected"))
  .catch((err) => console.log("Mongo error", err));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
//* routes - any req to user will be send to router router
app.use("/api/users", router);
// listen
app.listen(PORT, () => console.log(`Server Started at ${PORT} Port No.`));
