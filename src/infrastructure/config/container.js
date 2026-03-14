import dotenv from "dotenv";

import PlanetController from "../controller/PlanetController.js";
import CreatePlanet from "../../application/usecases/CreatePlanets.js";
import GetAllPlanets from "../../application/usecases/GetAllPlanets.js";
import InMemoryPlanetRepository from "../repositories/InMemoryPlanetRepositor.js";
import MongoPlanetRepository from "../repositories/MongoPlanetRepository.js";

dotenv.config();

// If MONGODB_URI is set, the app will use MongoDB as the persistence layer.
// Otherwise, it falls back to an in-memory repository (useful for local testing).
const useMongo = Boolean(process.env.MONGODB_URI);

const planetRepository = useMongo
  ? new MongoPlanetRepository({
      uri: process.env.MONGODB_URI,
      dbName: process.env.MONGODB_DB || "planetsdb",
      collectionName: process.env.MONGODB_COLLECTION || "planets",
    })
  : new InMemoryPlanetRepository();

const createPlanet = new CreatePlanet(planetRepository);
const getAllPlanets = new GetAllPlanets(planetRepository);

export const planetController = new PlanetController({ createPlanet, getAllPlanets });