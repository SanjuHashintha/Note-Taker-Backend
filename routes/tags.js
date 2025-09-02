import express from "express";
import { addTag, deleteTag, getTags, updateTag } from "../controllers/tags.js";
import { adminMiddleware, requireSignin } from "../middlewares/index.js";

const router = express.Router();

router.post("/tags", requireSignin, addTag);
router.get("/tags", requireSignin, getTags);
router.put("/tags/:id", requireSignin, updateTag);
router.delete("/tags/:id", requireSignin, deleteTag);

export default router;
