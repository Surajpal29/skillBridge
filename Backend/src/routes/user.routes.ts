import { Router } from "express"
import userControllers from "../controller/user.controllers"
import { authMiddleware } from "../middleware/auth.middleware"
import { authorizeRole } from "../middleware/role.middleware"


const router=Router()


router.get('/:id',authMiddleware,userControllers.getUserByIdController)
router.get("/",authMiddleware,authorizeRole("admin"),userControllers.getAllUserController)
router.put("/:id",authMiddleware,userControllers.updateUserController)
router.delete("/:id",authMiddleware,userControllers.deleteUserController)



export default router