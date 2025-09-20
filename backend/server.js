import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";
import contactModel from "./models/contactModel.js";

const app = express();
await connectDB();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/api/status", (req, res) => {
  res.send("Server is Running!");
});

// Get contact List
app.get("/api/contacts", async (req, res) => {
  try {
    const contactList = await contactModel.find();
    res.json({ success: true, contactList });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
});

//Add new contact
app.post("/api/contacts/add", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    await contactModel.create({
      name,
      email,
      phone,
    });

    res.json({ success: true, message: "Contact Added!" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
});

// update contacts
app.put("/api/contacts/edit/:id", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const { id } = req.params;

    await contactModel.findByIdAndUpdate(
      id,
      {
        name,
        email,
        phone,
      },
      { new: true }
    );

    res.json({ success: true, message: "Contact Edited!" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
});

// delete code
app.delete("/api/contacts/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await contactModel.findByIdAndDelete(id);

    res.json({ success: true, message: "Contact Deleted!" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
