import User from "../models/User.js";

// POST API – Create User
export const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET API – Get All Users
export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// PUT API – Update User
export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(user);
};
