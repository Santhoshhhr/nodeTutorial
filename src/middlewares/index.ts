import express from "express"
import {get,merge} from "lodash"
import {getUserSessionToken} from '../db/user'

export const isauthenticated = async (req:express.Request,res:express.Response,next:express.NextFunction) =>{

    try{

        const sessionToken = req.cookies['Santhosh']
        if(!sessionToken){
            return res.sendStatus(403)
        }

        const existingUser = getUserSessionToken(sessionToken)

        if (!existingUser){
            return res.sendStatus(403)
        }

        merge(req,{identity:existingUser})

        return next()
    }catch(e){
        console.log(e)
    }
}