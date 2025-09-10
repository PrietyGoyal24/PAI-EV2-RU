const express = require('express');
const auth = require('../middleware/authMiddleware');
const Favorite = require('../models/Favorite');

const router = express.Router();


router.get('/favorites', auth, async (req, res) => {
  try {
    const favs = await Favorite.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(favs);
  } catch (err) {
    res.status(500).send('Server error');
  }
});


router.post('/favorites', auth, async (req, res) => {
  try {
    const { mealId, mealData } = req.body;
   
    const exists = await Favorite.findOne({ user: req.user.id, mealId });
    if (exists) return res.status(400).json({ message: 'Already in favorites' });

    const fav = new Favorite({ user: req.user.id, mealId, mealData });
    await fav.save();
    res.json(fav);
  } catch (err) {
    res.status(500).send('Server error');
  }
});


router.delete('/favorites/:mealId', auth, async (req, res) => {
  try {
    const { mealId } = req.params;
    const removed = await Favorite.findOneAndDelete({ user: req.user.id, mealId });
    if (!removed) return res.status(404).json({ message: 'Favorite not found' });
    res.json({ message: 'Removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;