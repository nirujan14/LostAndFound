import LostItem from '../models/LostItem.js';

export const createLost = async (req, res) => {
  const { indexNumber, productName, description } = req.body;
  const image = req.file ? req.file.path : undefined;
  try {
    const item = await LostItem.create({ indexNumber, productName, description, image, createdBy: req.user._id });
    res.json(item);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getLost = async (req, res) => {
  try {
    const items = await LostItem.find().populate('createdBy', 'username indexNumber');
    res.json(items);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateLost = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    const { productName, description } = req.body;
    if (productName) item.productName = productName;
    if (description) item.description = description;
    if (req.file) item.image = req.file.path;
    await item.save();
    res.json(item);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteLost = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
