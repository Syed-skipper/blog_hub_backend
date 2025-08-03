const { User } = require("../models/model");

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Id is missing" });
    const findUser = await User.findById(id);
    if (!findUser) return req.status(400).json({ message: "User not Found" });
    return res.status(200).json(findUser);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
