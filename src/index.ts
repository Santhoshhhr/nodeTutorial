import express from 'express';
import http from "http";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import mongoose from "mongoose"
import dotenv from 'dotenv';

dotenv.config();

import router from './router'
const app = express()

app.use(cors({
    credentials: true
}))

app.use(bodyParser.json())

app.use(cookieParser())

app.use(compression())

const server = http.createServer(app)

server.listen(8080, () => {
    console.log("Server is running succesfully")
})
// mongodb+srv://santhoshkumar:<db_password>@cluster0.aypmnbv.mongodb.net/?appName=Cluster0
const Mongo_url = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/nodejs_web_server"

mongoose.Promise = Promise;
mongoose.connect(Mongo_url);
mongoose.connection.on('error', (error: Error) => console.log(error));


app.use('/', router())

