const Project = require("../models/Project");
const defaultProjects = require("../data/defaultProjects");

const seedProjects = async () => {
  const count = await Project.countDocuments();

  if (count === 0) {
    await Project.insertMany(defaultProjects);
    console.log("Default projects inserted");
  }
};

module.exports = seedProjects;
