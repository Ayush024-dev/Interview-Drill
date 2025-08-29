import User from "../models/user.model.js";
export const getUserProfile = (req, res) => {
    try {
      return res.json({
        user : req.user,
        loggedIn: true
      }); 
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Cannot get the user"})
    }
};

export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = req.body.name || user.name;
    user.picture = req.body.picture || user.picture;

    const updatedUser = await user.save();
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
  