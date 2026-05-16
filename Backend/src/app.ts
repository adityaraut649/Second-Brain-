import express from 'express';
import pageRouter from './route/pageRouter';
import connectDB from './Config/db';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();
connectDB();

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("API Working");
});


app.use(express.json());


// Routes
app.use('/api', pageRouter);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});