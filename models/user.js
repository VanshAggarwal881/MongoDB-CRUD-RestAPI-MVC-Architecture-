import mongoose from "mongoose";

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

export default User;
