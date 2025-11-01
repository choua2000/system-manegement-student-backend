import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import cors from 'cors';
import AppDataSource from './src/config/db';
import router from './src/routes/routes';
dotenv.config();
const app = express();
const PORT = process.env.PORT;
AppDataSource
app.use(express.json());
app.use(bodyParser.json());
app.use(cors());
app.use('/api', router);
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});