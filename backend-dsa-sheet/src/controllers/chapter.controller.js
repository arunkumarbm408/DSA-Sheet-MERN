const Chapter = require("../models/Chapter");

exports.getChapters = async (req, res) => {
  const chapters = await Chapter.find();
  res.json(chapters);
};

exports.createChapter = async (req, res) => {
  const chapter = await Chapter.create(req.body);
  res.json(chapter);
};
