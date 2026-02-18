import { Router } from "express";
import projectController  from "../controller/project.controllers";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorizeRole } from "../middleware/role.middleware";

const router=Router();

router.post("/create",authMiddleware,authorizeRole("company"),projectController.createProjectController)
router.get("/public",authMiddleware,projectController.getPublicProjectsController)
router.get("/:id",authMiddleware,projectController.getSingleProjectController)
router.put("/:id",authMiddleware,authorizeRole("company"),projectController.updateProjectController)
router.delete("/:id",authMiddleware,authorizeRole("company"),projectController.deleteProjectController)


export default router;