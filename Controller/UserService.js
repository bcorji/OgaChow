const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userModel = require('../Model/UserModel');

// Create a new user
const createUser = async (req, res) => {
  try {
    const { username, email, password, phone, gender } = req.body;

    if(await userModel.findOne({ email })) {
      return res.status(400).json({ message: 'User already exists' });
    }

    if(await userModel.findOne({ phone })) {
      return res.status(400).json({ message: 'Phone number already exists' });
    }

    // Hash the password before saving it to the database
    const hashedPassword = await bcrypt.hash(password, 3);

    // Create a new user instance and save it to the database
    const user = new userModel({ username, email, password: hashedPassword, phone, gender });
    await user.save();
    res.status(201).json(user);

  } catch (error) {
    throw new Error('Error creating user: ' + error.message);
  }
};

// Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    res.status(200).json({ message: 'Login successful', user });

  } catch (error) {
    throw new Error('Error logging in user: ' + error.message);
  }
};

module.exports = {
  createUser,
  loginUser
};