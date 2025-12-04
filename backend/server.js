import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'


dotenv.config()

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/mydatabase")
  .then(() => console.log("Local DB connected"))
  .catch((err) => console.log("Error ⇒", err));


//model
const Todo = mongoose.model("Todo", new mongoose.Schema({
    text: String,
}));

app.get('/todos', async (req, res) => {
    res.json(Todo.find());
})

app.post('/todos', async (req, res) => {
    const todo = await Todo.create({text: req.body.text})
    res.json(todo)
})

app.listen(process.env.PORT,() => {
    console.log(`Server started on port ${process.env.PORT}`);
})