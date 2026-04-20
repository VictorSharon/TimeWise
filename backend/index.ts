import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = 8080;

app.use(cors({
  origin : ["http://localhost:5173"]
}));

app.get("/", (req: Request, res: Response) => {
  res.send("welcome to the node server");
});

app.get("/api/placeholder", (req: Request, res: Response) => {
  res.json({message: "placeholder API"});
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});