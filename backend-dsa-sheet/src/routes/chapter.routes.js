const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { getChapters, createChapter } = require("../controllers/chapter.controller");

router.get("/", auth, getChapters);
router.post("/", auth, createChapter);

module.exports = router;
