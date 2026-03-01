// import express from "express";
// import { addUser, loginUser } from "../controllers/authController.js";

// const router = express.Router();

// // Only authenticated users can add new users
// router.post("/add", addUser);

// router.post("/login", loginUser);

// export default router;

import express from "express";
import {loginUser, addUser, getUser, updateFaculty, deleteFaculty ,updatePassword} from "../controllers/authController.js";

const router = express.Router();

router.post("/login", loginUser);
router.post("/", addUser);
router.get("/", getUser);
router.put("/:id", updateFaculty);
router.put("/reset/:id", updatePassword);
router.delete("/:id", deleteFaculty);

export default router;
