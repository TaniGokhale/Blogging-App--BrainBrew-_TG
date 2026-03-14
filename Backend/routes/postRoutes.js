const router = require("express").Router();
const auth = require("../middleware/middleware");
const ctrl = require("../controller/postController");

router.get("/",ctrl.getAll);
router.get("/:id",ctrl.getOne);

router.post("/",auth,ctrl.createPost);
router.get("/user/my",auth,ctrl.getMyPosts);
router.put("/:id",auth,ctrl.updatePost);
router.delete("/:id",auth,ctrl.deletePost);
router.put("/like/:id",auth,ctrl.toggleLike);
router.get("/:id",ctrl.getOne);
router.put("/view/:id",ctrl.addView);
module.exports = router;