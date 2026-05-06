const mongoose = require("mongoose");

// 🔹 Project Schema
const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: [String],
  github: String,
  live: String,
  image: String,
  featured: { type: Boolean, default: false }
});

// 🔹 Experience Schema
const experienceSchema = new mongoose.Schema({
  company: String,
  role: String,
  duration: String,
  location: String,
  description: String
});

// 🔹 Education Schema
const educationSchema = new mongoose.Schema({
  institution: String,
  degree: String,
  duration: String,
  description: String
});

// 🔹 Training Schema

const trainingSchema = new mongoose.Schema({
  title: String,
  organization: String,
  duration: String,
  location: String,
  description: String,
  certificateLink: String
});

// 🔹 Testimonial Schema
const testimonialSchema = new mongoose.Schema({
  name: String,
  feedback: String,
  role: String,
  company: String
});

// 🔹 Main Portfolio Schema
const portfolioSchema = new mongoose.Schema(
  {
    // 🔥 Basic Info
    name: { type: String, required: true },
    title: String,
    profileImage: String,
    resumeLink: String,
    availability: {
      type: String,
      enum: ["Available", "Busy", "Open to Work"],
      default: "Available"
    },

    // 🧠 About Section
    bio: String,
    about: String,

    // 📞 Contact Info
    contact: {
      email: String,
      phone: String,
      location: String,
      website: String
    },

    // 🌐 Social Links
    socialLinks: {
      github: String,
      linkedin: String,
      twitter: String,
      instagram: String,
      youtube: String
    },

    // 📊 Stats
    stats: [
      {
        label: String,
        value: String
      }
    ],

    // 🛠 Skills (Grouped)
    skills: {
      frontend: [String],
      backend: [String],
      tools: [String],
      other: [String]
    },

    // 💼 Projects
    projects: [projectSchema],

    // 🏢 Experience
    experience: [experienceSchema],

    // 🎓 Education
    education: [educationSchema],

    // 🎓 Training
    trainings: [trainingSchema],

    // 💬 Testimonials
    testimonials: [testimonialSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);