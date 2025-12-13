const {Router} = require("express")
const { register, login } = require("../controller/registration.controller")


const registrationRouter = Router()

registrationRouter.post("/register",register)
registrationRouter.post("/login",login)

module.exports = registrationRouter