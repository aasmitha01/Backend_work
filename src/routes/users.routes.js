import express from "express";
import{
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} from "../controllers/users.controllers.js";
import { validateUser } from "../validations/users.validations.js";
const router =express.router();
router.post("/",validateUser,createUser);
router.get("/",getUsers);
router.get("/:id",getUserById);
router.put("/:id",updateUser);
router.delete("/:id",deleteUser);
export default router;
