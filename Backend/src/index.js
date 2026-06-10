const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const connectDb = require('./config/db-config.js');


const { PORT } = require('./config/serverConfig.js');

const apiRouter = require('./routes/index.js');

const setUpAndStartServer = async () => {
     const app = express();

     app.use(express.json());
     app.use(express.urlencoded({extended:true}));
     app.use(cookieParser());
     const coreOptions = {
        origin: "http://localhost:5173",
        credentials: true
     }
     app.use(cors(coreOptions));

     app.use('/api', apiRouter);

     app.listen(PORT, ()=> {
        console.log(`Server listening port : ${PORT}`);
        connectDb();

        
        
     })
}

setUpAndStartServer();