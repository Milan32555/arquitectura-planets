import express from "express";

import planetRoutes from "./infrastructure/routes/planetRoutes.js";

import { planetController } from "./infrastructure/config/container.js";

const app = express();

app.use(express.json());

app.use("/api", planetRoutes(planetController));

export default app;