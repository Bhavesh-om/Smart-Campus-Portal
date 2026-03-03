const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* -------- MongoDB -------- */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* -------- Complaint Schema -------- */
const ComplaintSchema = new mongoose.Schema({
  name: String,
  dept: String,
  complaint: String,
}, { timestamps: true });

const Complaint = mongoose.model("Complaint", ComplaintSchema);

/* -------- Complaint APIs -------- */

// Add complaint
app.post("/addComplaint", async (req, res) => {
  try {
    const newComplaint = new Complaint(req.body);
    await newComplaint.save();
    res.json({ message: "Complaint saved!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving complaint" });
  }
});

// Get all complaints
app.get("/getComplaints", async (req, res) => {
  try {
    const data = await Complaint.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching complaints" });
  }
});

// Delete complaint
app.delete("/deleteComplaint/:id", async (req, res) => {
  try {
    await Complaint.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting complaint" });
  }
});

/* -------- Test Route -------- */
app.get("/", (req, res) => {
  res.json({ message: "Backend Connected Successfully 🚀" });
});

/* -------- Server -------- */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});