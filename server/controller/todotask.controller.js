const { read_file, write_file } = require("../fs/file-manager");
const { v4 } = require("uuid");

//get
const getAllTask = async (req, res) => {
  try {
    const database = read_file("task.json");
    res.status(200).json(database);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//get_one

const getOneTask = async (req, res) => {
  try {
    const { id } = req.params;
    const database = read_file("task.json");
    const foundedTask = database.find((task) => task.id === id);

    if (!foundedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }
    res.status(200).json(foundedTask);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//post
const addTask = async (req, res) => {
  try {
    const { task, deadline } = req.body;

    const fileDataTask = read_file("task.json");

    fileDataTask.push({
      id: v4(),
      task,
      deadline,
      user_id: req.user.id
    });

    write_file("task.json", fileDataTask);

    res.status(201).json({
      message: "Successfully added new a task",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//update
const updateTask = async (req, res) => {
  try {
    const { task, deadline } = req.body;
    const { id } = req.params;
    const database = read_file("task.json");
    const foundedTask = database.find((task) => task.id === id);
    if (!foundedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    if (foundedTask.user_id !== req.user.id){
     return res.status(403).json({
        message: "This task isn't yours, You cannot update others task!"
      })
    }

    database.forEach((vazifa) => {
      if (vazifa.id === id) {
        vazifa.task = task ? task : vazifa.task;
        vazifa.deadline = deadline ? deadline : vazifa.deadline;
      }
    });
    write_file("task.json", database);
    res.status(200).json({
      message: "Successfully updated task",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//delete
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const database = read_file("task.json");
    const foundedTask = database.find((vazifa) => vazifa.id === id);
    if (!foundedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    if (foundedTask.user_id !== req.user.id){
     return res.status(403).json({
        message: "This task isn't yours, You cannot delete others task!"
      })
    }

    database.forEach((vazifa, index) => {
      if (vazifa.id === id) {
        database.splice(index, 1);
      }
    });
    write_file("task.json", database);
    res.status(200).json({
      message: "Successfully deleted task",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = { 
    getAllTask,
    getOneTask,
    addTask,
    updateTask,
    deleteTask
}