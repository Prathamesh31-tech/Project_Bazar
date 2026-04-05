const express = require("express");
const jwt = require("jsonwebtoken");

const Project = require("../models/Project");
const Enquiry = require("../models/Enquiry");
const adminAuth = require("../middleware/adminAuth");
const slugify = require("../utils/slugify");

const router = express.Router();

const createAdminToken = () =>
  jwt.sign(
    {
      role: "admin",
      email: process.env.ADMIN_EMAIL || "admin@projectbazaar.com"
    },
    process.env.JWT_SECRET || "dev-secret-key",
    { expiresIn: "12h" }
  );

const normalizeList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL || "admin@projectbazaar.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ success: false, message: "Invalid admin credentials." });
  }

  return res.json({
    success: true,
    token: createAdminToken(),
    admin: {
      email: adminEmail
    }
  });
});

router.get("/dashboard", adminAuth, async (req, res) => {
  try {
    const [projects, enquiries] = await Promise.all([
      Project.find().sort({ createdAt: -1 }),
      Enquiry.find().sort({ createdAt: -1 })
    ]);

    return res.json({ success: true, projects, enquiries });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load admin dashboard." });
  }
});

router.post("/projects", adminAuth, async (req, res) => {
  try {
    const {
      title,
      category,
      audience,
      price,
      shortDescription,
      fullDescription,
      coverImage,
      liveDemoUrl,
      githubUrl,
      status,
      featured,
      techStack,
      highlights
    } = req.body;

    if (
      !title ||
      !category ||
      !audience ||
      !price ||
      !shortDescription ||
      !fullDescription ||
      !coverImage ||
      !liveDemoUrl ||
      !status
    ) {
      return res.status(400).json({ success: false, message: "All required project fields must be filled." });
    }

    const baseSlug = slugify(title);
    let slug = baseSlug;
    let counter = 1;

    while (await Project.findOne({ slug })) {
      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const project = await Project.create({
      title,
      slug,
      category,
      audience,
      price,
      shortDescription,
      fullDescription,
      coverImage,
      liveDemoUrl,
      githubUrl: githubUrl || "Paid access only",
      status,
      featured: Boolean(featured),
      techStack: normalizeList(techStack),
      highlights: normalizeList(highlights)
    });

    return res.status(201).json({ success: true, project });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to create project." });
  }
});

router.put("/projects/:id", adminAuth, async (req, res) => {
  try {
    const existingProject = await Project.findById(req.params.id);

    if (!existingProject) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }

    const nextTitle = req.body.title || existingProject.title;
    const nextSlug = slugify(nextTitle);

    if (!nextSlug) {
      return res.status(400).json({ success: false, message: "Project title is required." });
    }

    const conflictingProject = await Project.findOne({
      slug: nextSlug,
      _id: { $ne: req.params.id }
    });

    if (conflictingProject) {
      return res.status(409).json({
        success: false,
        message: "Another project already uses this title. Please use a different title."
      });
    }

    const payload = {
      title: nextTitle,
      slug: nextSlug,
      category: req.body.category || existingProject.category,
      audience: req.body.audience || existingProject.audience,
      price: req.body.price || existingProject.price,
      shortDescription: req.body.shortDescription || existingProject.shortDescription,
      fullDescription: req.body.fullDescription || existingProject.fullDescription,
      coverImage: req.body.coverImage || existingProject.coverImage,
      liveDemoUrl: req.body.liveDemoUrl || existingProject.liveDemoUrl,
      githubUrl: req.body.githubUrl || existingProject.githubUrl || "Paid access only",
      status: req.body.status || existingProject.status,
      featured:
        typeof req.body.featured === "boolean" ? req.body.featured : Boolean(existingProject.featured),
      techStack: normalizeList(req.body.techStack).length
        ? normalizeList(req.body.techStack)
        : existingProject.techStack,
      highlights: normalizeList(req.body.highlights).length
        ? normalizeList(req.body.highlights)
        : existingProject.highlights
    };

    existingProject.set(payload);
    await existingProject.save();
    const project = await Project.findById(req.params.id);

    return res.json({ success: true, project });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to update project."
    });
  }
});

router.delete("/projects/:id", adminAuth, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }

    return res.json({ success: true, message: "Project deleted successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to delete project." });
  }
});

router.get("/enquiries", adminAuth, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    return res.json({ success: true, enquiries });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load enquiries." });
  }
});

module.exports = router;
