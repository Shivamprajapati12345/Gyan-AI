const User = require('../models/User');
const Chat = require('../models/Chat');
const { publicUser } = require('../utils/auth');
exports.getDashboard = async (req, res, next) => {
  try {
    const user = await User.findById(req.auth.sub);
    if (!user) return res.status(401).json({ message: 'Account no longer exists.' });
    const [totalQuestions, recentChats] = await Promise.all([Chat.countDocuments({ user: user._id }), Chat.find({ user: user._id }).sort({ createdAt: -1 }).limit(10).lean()]);
    res.json({ user: publicUser(user), totalQuestions, recentChats });
  } catch (error) { next(error); }
};
