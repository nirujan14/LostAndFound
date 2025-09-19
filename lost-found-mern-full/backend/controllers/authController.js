import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const register = async (req, res) => {
  const { indexNumber, username, password, role } = req.body;
  try {
    const exist = await User.findOne({ indexNumber });
    if (exist) return res.status(400).json({ message: 'Index already registered' });
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const user = await User.create({ indexNumber, username, password: hashed, role });
    res.json({ token: generateToken(user._id), user: { _id: user._id, indexNumber: user.indexNumber, username: user.username, role: user.role } });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const login = async (req, res) => {
  const { indexNumber, password } = req.body;
  try {
    const user = await User.findOne({ indexNumber });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    res.json({ token: generateToken(user._id), user: { _id: user._id, indexNumber: user.indexNumber, username: user.username, role: user.role } });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
