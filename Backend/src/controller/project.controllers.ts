import { Request, Response } from "express";
import ProjectModel from "../models/project.model";
import mongoose from "mongoose";


const createProjectController = async (
  req: Request,
  res: Response
) => {
  try {
    const { title, description, requiredSkills, deadline } = req.body;
    const user = (req as any).user;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const project = await ProjectModel.create({
      title,
      description,
      requiredSkills,
      deadline,
      companyId: user._id,
    });

    console.log(project)

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create project",
    });
  }
};


const getPublicProjectsController = async (
  req: Request,
  res: Response
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 6, 20);

    const skip = (page - 1) * limit;

    // Sirf open projects
    const total = await ProjectModel.countDocuments({ status: "open" });

    const projects = await ProjectModel.find({ status: "open" })
      .populate("companyId", "name email") // sirf selected fields
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalProjects: total,
      projects,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

const getSingleProjectController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const  id  = req.params.id as string;
    // console.log(id);
    
    // 1️⃣ Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    // 2️⃣ Find project (only open if public)
    const project = await ProjectModel.findOne({
      _id: id,
      status: "open", // optional but recommended
    }).populate("companyId", "name email");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      project,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch project",
    });
  }
};

const updateProjectController = async (
  req: Request,
  res: Response
) => {
  try {
    const id  = req.params.id as string;
    const user = (req as any).user;

    // 1️⃣ Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    // 2️⃣ Find Project
    const project = await ProjectModel.findById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // 3️⃣ Ownership Check
    if (project.companyId.toString() !== user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can update only your own project",
      });
    }

    // 4️⃣ Prevent companyId change
    delete req.body.companyId;

    // 5️⃣ Update
    const updatedProject = await ProjectModel.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project: updatedProject,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update project",
    });
  }
};

const deleteProjectController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string;
    const user = (req as any).user;

    // 1️⃣ Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    // 2️⃣ Find project
    const project = await ProjectModel.findById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // 3️⃣ Ownership check
    if (project.companyId.toString() !== user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can delete only your own project",
      });
    }

    // 4️⃣ Delete project
    await ProjectModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete project",
    });
  }
};



export default {createProjectController,getPublicProjectsController,getSingleProjectController,updateProjectController,deleteProjectController}