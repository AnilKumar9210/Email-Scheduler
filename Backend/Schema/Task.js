import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true
  },

  content: {
    type: String,
    required: true
  },

  recipients: [{
    type: String,
    required: true
  }],

  scheduleAt: {
    type: Date,
    required: true
  },

  status: {
    type: String,
    enum: ["pending", "processing", "sent", "failed"],
    default: "pending"
  },

  sentCount: {
    type: Number,
    default: 0
  },

  failedCount: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
