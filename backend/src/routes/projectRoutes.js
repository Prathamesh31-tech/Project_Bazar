const express = require("express");

const Project = require("../models/Project");

const router = express.Router();

const toPublicProject = (project) => ({
  _id: project._id,
  title: project.title,
  slug: project.slug,
  category: project.category,
  audience: project.audience,
  price: project.price,
  shortDescription: project.shortDescription,
  fullDescription: project.fullDescription,
  coverImage: project.coverImage,
  liveDemoUrl: project.liveDemoUrl,
  status: project.status,
  featured: project.featured,
  techStack: project.techStack,
  highlights: project.highlights,
  paymentRequired: true,
  accessPolicy: "Full source code is shared only after payment confirmation."
});

router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    return res.json({ success: true, projects: projects.map(toPublicProject) });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load projects." });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug });

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }

    return res.json({ success: true, project: toPublicProject(project) });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load project details." });
  }
});

module.exports = router;
