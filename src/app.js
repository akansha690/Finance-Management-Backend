
import express from 'express'
import { config } from '../config/config.js';
import logger from '../config/logger.js';

const app = express()

app.get('/ping', (req, res)=>{
    res.send("Ping");
})

app.listen(config.PORT, ()=>{
    console.log(`Server is listening on ${config.PORT}`);
    // logger.info("App is listening", {admin: "updating", viewer: "viewing"});
    // logger.info();
})