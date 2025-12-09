
const express = require("express")
require("dotenv").config()
const cors = require("cors")
const registrationRouter = require("./router/registration.routes")
const taskRouter = require("./router/task.routes")



const app = express()
app.use(cors())
app.use(express.json())
const PORT = process.env.PORT || 3000

// router
app.use("/register",registrationRouter)
app.use("/task",taskRouter)

app.listen(PORT, () => {
    console.log("server is running at:", PORT);
    
})