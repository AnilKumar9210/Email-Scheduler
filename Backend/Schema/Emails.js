import mongoose from "mongoose";

const emailSchema = new mongoose.Schema({
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Task",
    required: true
  },
  to: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "sent", "failed"],
    default: "pending"
  },
  sentAt: {
    type: Date,
    default: null
  },
  error: {
    type: String,
    default: null
  }
}, { timestamps: true });

export default mongoose.model("Email", emailSchema);
