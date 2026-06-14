const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 8082;
const DB_URL = "mongodb+srv://pradnyaginde111_db_user:Pk6Gc08XbdKEyXT3@cluster0.xrajhbs.mongodb.net/?appName=Cluster0";

const taskRoutes = require("./routes/task.routes");
const dns = require("node:dns/promises");

(async () => {
  await dns.setServers(["1.1.1.1"]);
})();

mongoose.connect(DB_URL)
.then(()=> console.log("DB Connected!"))
.catch((error)=> console.log("Error in connecting DB ", error));

app.use(cors());
app.use(express.json());

app.use("/tasks", taskRoutes);

app.listen(PORT, ()=> {
    console.log(`Backend listening on PORT ${PORT}!`);
});

// const taskModel = require("./models/task.model"); --> to check task model

// const TaskService = require("./services/task.service"); --> to check task service

// const TaskServiceInstance = new TaskService();
// console.log(
//   TaskServiceInstance.find,
//   TaskServiceInstance.create,
//   TaskServiceInstance.update,
//   TaskServiceInstance.delete
// );


// const {
//   getTasks,
//   createTask,
//   updateTask,
//   deleteTask,
// } = require("./controllers/task.controller"); --> to check task controller

// console.log(getTasks, createTask, updateTask, deleteTask);