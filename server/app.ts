import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const app: Application = express();


const PORT: number = Number(process.env.PORT) || 5000;

app.use(express.json());



import "./utils/dbConnect";
import router from "./controllers/users";
import privaterouter from "./controllers/private";
import middleware from "./Auth/auth";



app.get("/", (req: Request, res: Response): void => {
  try {
    res.status(200).json({ msg: "The server is up and running" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


app.use("/users", router);
app.use(middleware);
app.use("/private", privaterouter);


app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

export default app;