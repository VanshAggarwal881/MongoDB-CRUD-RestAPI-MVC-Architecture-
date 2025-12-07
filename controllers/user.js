import User from "../models/user.js";

async function getAllUsers(req, res) {
  const dbUser = await User.find({});

  return res.json(dbUser);
}

async function getUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404);
  // console.log(user);
  return res.json(user);
}

async function addNewUser(req, res) {
  const body = req.body;
  console.log(body);
  const result = await User.create({
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    gender: body.gender,
    jobTitle: body.job_title,
  });

  console.log(result);
  return res.status(201).json({ msg: "user created successfully" });
}

async function deleteUser(req, res) {
  const id = req.params.id;

  const deleteduser = await User.findByIdAndDelete(id);
  return res.json({ message: "deleted successfully", deleteduser });
}

async function updateUserById(req, res) {
  const id = req.params.id;
  const updates = req.body;
  console.log(updates);

  if (!updates)
    return res.status(400).json({ message: "give fields to update" });
  else updates.lastName = updates.last_name;

  await User.findByIdAndUpdate(id, updates, { new: true });

  return res.json({ message: "User updated successfully" });
}
export { getAllUsers, getUserById, addNewUser, deleteUser, updateUserById };
