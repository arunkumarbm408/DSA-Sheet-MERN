const mongoose = require("mongoose");

const chapterSchema = new mongoose.Schema({
  title: String,
  topics: [
    {
      title: String,
      problems: [
        {
          title: String,
          youtubeLink: String,
          practiceLink: String,
          articleLink: String,
          difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"]
          }
        }
      ]
    }
  ]
});

module.exports = mongoose.model("Chapter", chapterSchema);
