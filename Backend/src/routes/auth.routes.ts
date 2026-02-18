import authController from "../controller/auth.controllers"
import {Router} from "express"
import { authMiddleware } from "../middleware/auth.middleware"

const router=Router()

router.post("/register",authController.registerUserController)
router.post("/login",authController.loginUserController)
router.post("/logout",authMiddleware,authController.logoutUserController)
router.get("/me",authMiddleware,authController.getMeController)

export default router;