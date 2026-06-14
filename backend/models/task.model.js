const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["TODO", "DONE"], default: "TODO" },
    // created_on: { type: Date, required: true },
    linkedFile: { data: Buffer, contentType: String, },
    deadline: { type: Date, required: true },
  },
  { timestamps: true }
);

const taskModel = mongoose.model("Task", taskSchema);

// console.log(taskModel); --> to check task model
module.exports = taskModel;