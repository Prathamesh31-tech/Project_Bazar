const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    slug: {
      type: String,
      required: true,
      unique: true
    },
    category: {
      type: String,
      required: true
    },
    audience: {
      type: String,
      required: true
    },
    price: {
      type: String,
      required: true
    },
    shortDescription: {
      type: String,
      required: true
    },
    fullDescription: {
      type: String,
      required: true
    },
    coverImage: {
      type: String,
      required: true
    },
    liveDemoUrl: {
      type: String,
      required: true
    },
    githubUrl: {
      type: String,
      required: true
    },
    status: {
      type: String,
      required: true
    },
    featured: {
      type: Boolean,
      default: false
    },
    techStack: {
      type: [String],
      default: []
    },
    highlights: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Project", projectSchema);
