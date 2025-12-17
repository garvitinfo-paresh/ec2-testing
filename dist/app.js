"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
// import connectDB from "./config/db";
// import morgan from './'
const morgan_1 = __importDefault(require("morgan"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
dotenv_1.default.config();
// dotenv.config({ path: "./.env" });
// app.use(morgan("dev"));
app.use((0, morgan_1.default)("common", {
    stream: fs_1.default.createWriteStream(path_1.default.join(__dirname, "access.log"), {
        flags: "a",
    }),
}));
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: true }));
// const PORT: Number = Number(process.env.PORT);
// const DBURL : string = String(process.env.MONGO_URL);
// connectDB(DBURL);
app.get("/", async (request, response) => {
    console.log("Hello");
    try {
        await response.json({ msg: Date.now().toString() });
    }
    catch (error) {
        console.error(error);
        response.status(404).json({ msg: "Page not found" });
    }
});
// app.listen(PORT || 5001, () => {
//   console.log("Server is started at PORT:", PORT);
// });
let port = Number(process.env.PORT);
const FALLBACK_PORT = 3000; // Your alternative port
// 2. Validate if the port is a valid number and within the valid range
if (Number.isNaN(port)) {
    console.warn(`Invalid port received: ${process.env.PORT}. Falling back to default port ${FALLBACK_PORT}.`);
    port = FALLBACK_PORT;
}
// 3. Start the server on the valid port
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
//# sourceMappingURL=app.js.map