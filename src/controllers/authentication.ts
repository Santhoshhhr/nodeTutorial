import express from 'express'

import { findEmail, createUser } from "../db/user"

import { random, authentication } from "../helpers/index"

export const login = async (req: express.Request, res: express.Response) => {
    try {
        const { email, password, username } = req.body

        const getuser = await findEmail(email).select('+authentication.salt +authentication.password')
        //  if(getuser){
        //     res.sendStatus(200).send("Existing user")
        //  }
        //  else{
        //     res.sendStatus(400)
        //  }

        console.log("--- DEBUGGING AUTH ---");
        console.log("Request Headers:", req.headers);
        console.log("Request Body:", req.body);
        if (!password) {
            console.log("ERROR: Password is missing in request body");
            return res.sendStatus(400);
        }
        console.log("Input Password:", password);
        console.log("Input Password Length:", password.length);
        console.log("Stored Salt:", getuser.authentication.salt);
        console.log("Stored Hash:", getuser.authentication.password);

        const expectedPassword = authentication(getuser.authentication.salt, password);
        console.log("Calculated Hash:", expectedPassword);
        console.log("Match?", expectedPassword === getuser.authentication.password);
        console.log("----------------------");


        if (expectedPassword != getuser.authentication.password) {
            return res.sendStatus(403);
        }

        const salt = random()
        getuser.authentication.sessionToken = authentication(salt, getuser._id.toString())

        await getuser.save()

        res.cookie("Santhosh", getuser.authentication.sessionToken, { domain: 'localhost', path: '/' })

        return res.status(200).json(getuser).end()

    } catch (error) {
        console.log(error)
    }
}

export const register = async (req: express.Request, res: express.Response) => {
    try {
        const { email, password, username } = req.body


        const existuser = await findEmail(email)

        if (existuser) {
            return res.sendStatus(400)
        }

        const salt = random()

        const user = await createUser({
            email,
            username,
            authentication: {
                salt,
                password: authentication(salt, password)
            },
        })



        return res.status(200).json(user).end();

    } catch (error) {
        console.log(error)
        return res.sendStatus(400)
    }
}