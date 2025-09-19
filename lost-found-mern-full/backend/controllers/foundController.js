import FoundItem from '../models/FoundItem.js';

export const createFound = async (req, res) => {
  const { productName, foundLocation, fineAmount } = req.body;
  const image = req.file ? req.file.path : undefined;
  try {
    const item = await FoundItem.create({ productName, foundLocation, fineAmount: fineAmount || 0, image, createdBy: req.user._id });
    res.json(item);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getFound = async (req, res) => {
  try {
    const items = await FoundItem.find().populate('createdBy', 'username');
    res.json(items);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateFound = async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    const { productName, foundLocation, fineAmount, verified } = req.body;
    if (productName) item.productName = productName;
    if (foundLocation) item.foundLocation = foundLocation;
    if (fineAmount !== undefined) item.fineAmount = fineAmount;
    if (verified !== undefined) item.verified = verified;
    if (req.file) item.image = req.file.path;
    await item.save();
    res.json(item);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteFound = async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
