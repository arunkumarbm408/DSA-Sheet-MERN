const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { updateProgress, getProgress } = require("../controllers/progress.controller");

router.post("/", auth, updateProgress);
router.get("/", auth, getProgress);

module.exports = router;
