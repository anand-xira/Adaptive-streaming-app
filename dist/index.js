import express, {} from "express";
import { serverConfig } from "./config/serverConfig.js";
const app = express();
const port = serverConfig.port || 3000;
app.get("/ping", (req, res) => {
    return res.status(200).json({
        message: "pong!",
    });
});
app.listen(port, () => {
    console.log(`server is running on port: ${port}`);
});
//# sourceMappingURL=index.js.map