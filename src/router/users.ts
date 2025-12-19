import express from "express"

import {getAllUsers} from "../controllers/users"
import {isauthenticated} from "../middlewares/index"


export default(router:express.Router)=>{
    router.get("/users",isauthenticated,getAllUsers)
}