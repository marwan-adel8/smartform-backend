import Form from "../models/formModel.js";


export const createForm = async (req, res) => {
  try {
    const form = await Form.create(req.body);
    res.status(201).json({
      message: "Form submitted successfully!",
      data: form,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getForms = async (req, res) => {
  try {
    const forms = await Form.find();
    res.status(200).json(forms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
