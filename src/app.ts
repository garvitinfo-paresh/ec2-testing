import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
// import connectDB from "./config/db";
// import morgan from './'
import morgan from "morgan";
import fs from "fs";
import path from "path";

const app: express.Application = express();
dotenv.config();
// dotenv.config({ path: "./.env" });

// app.use(morgan("dev"));

app.use(
  morgan("common", {
    stream: fs.createWriteStream(path.join(__dirname, "access.log"), {
      flags: "a",
    }),
  })
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// const PORT: Number = Number(process.env.PORT);
// const DBURL : string = String(process.env.MONGO_URL);

// connectDB(DBURL);

app.get("/", async (request: Request, response: Response) => {
  console.log("Hello");
  try {
    await response.json({ msg: Date.now().toString() });
  } catch (error) {
    console.error(error);
    response.status(404).json({ msg: "Page not found" });
  }
});

// app.listen(PORT || 5001, () => {
//   console.log("Server is started at PORT:", PORT);
// });

let port: Number = Number(process.env.PORT);
const FALLBACK_PORT = 3000; // Your alternative port

// 2. Validate if the port is a valid number and within the valid range
if (Number.isNaN(port)) {
  console.warn(
    `Invalid port received: ${process.env.PORT}. Falling back to default port ${FALLBACK_PORT}.`
  );
  port = FALLBACK_PORT;
}

// 3. Start the server on the valid port
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
