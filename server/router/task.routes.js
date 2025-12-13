const {Router} = require("express")

const authorization = require("../middleware/authorization")
const { getAllTask, getOneTask, addTask, updateTask, deleteTask } = require("../controller/todotask.controller")


const taskRouter = Router()

taskRouter.get("/get_all_tasks",getAllTask)
taskRouter.get("/get_one_task/:id",getOneTask)
taskRouter.post("/add_task", authorization, addTask)
taskRouter.put("/update_task/:id", authorization, updateTask)
taskRouter.delete("/delete_task/:id", authorization, deleteTask)



module.exports = taskRouter