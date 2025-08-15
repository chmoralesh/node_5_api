import express from "express";
import cors from "cors";
import "dotenv/config";

import allRoutes from "./routes/allRoutes.js";
import { travelLog } from "./middleware/travel.middleware.js";

const PORT = process.env.PORT || 3200;
const app = express();
app.use(express.json());
app.use(cors());
app.use(travelLog);

//

app.use("/api", allRoutes);

app.listen(PORT, console.log(`🔥 Server On http://localhost:${PORT}`));
