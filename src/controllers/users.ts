import express from "express"

import {getUsers} from "../db/user"


export const getAllUsers = async (req:express.Request,res:express.Response)=>{

    try{

        const fetchusers = await getUsers();

        return res.status(200).json(fetchusers);



    }catch(e){
        console.log(e)
        return res.sendStatus(403)
    }
}