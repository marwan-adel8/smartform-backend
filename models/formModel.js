import mongoose from "mongoose";

const formSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    age: Number,
    password: { type: String, required: true },
    city: String,
    country: String,
    gender: String,
    jobTitle: String,
    company: String,
    website: String,
    bio: String,
    linkedin: String,
    github: String,
    twitter: String,
    dob: String,
    skills: String,
    experience: Number,
    terms: Boolean,
  },
  { timestamps: true }
);

const Form = mongoose.model("Form", formSchema);

export default Form;
