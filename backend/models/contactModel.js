import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: Number,
});

const contactModel =
  mongoose.models.contact || mongoose.model("Contact", contactSchema);

export default contactModel;
