import express, { type Request, type Response, type Express } from "express";
import { serverConfig } from "./config/serverConfig.js";

const app: Express = express();
const port = serverConfig.port || 3000;

app.get("/ping", (req: Request, res: Response) => {
  return res.status(200).json({
    message: "pong!",
  });
});

app.listen(port, () => {
  console.log(`server is running on port: ${port}`);
});
