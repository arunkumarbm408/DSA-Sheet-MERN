const User = require("../models/User");

exports.updateProgress = async (req, res) => {
  const { problemId } = req.body;
  const user = await User.findById(req.userId);

  if (user.completedProblems.includes(problemId)) {
    user.completedProblems = user.completedProblems.filter(
      (id) => id !== problemId
    );
  } else {
    user.completedProblems.push(problemId);
  }

  await user.save();
  res.json(user.completedProblems);
};

exports.getProgress = async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user.completedProblems);
};
