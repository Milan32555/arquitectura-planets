import { MongoClient } from "mongodb";
import PlanetRepository from "../../domain/repositories/PlanetRepository.js";

export default class MongoPlanetRepository extends PlanetRepository {
  /**
   * @param {object} options
   * @param {string} options.uri - MongoDB connection string (e.g. mongodb://localhost:27017)
   * @param {string} options.dbName - Database name
   * @param {string} options.collectionName - Collection name
   */
  constructor({ uri, dbName = "planetsdb", collectionName = "planets" }) {
    super();

    if (!uri) {
      throw new Error("MONGODB_URI is required to use MongoPlanetRepository");
    }

    // New MongoDB driver versions no longer support `useNewUrlParser` and `useUnifiedTopology`.
    // The driver handles these options automatically.
    this.client = new MongoClient(uri);

    this.ready = this.client.connect().then(() => {
      const db = this.client.db(dbName);
      this.collection = db.collection(collectionName);
    });
  }

  async save(planet) {
    await this.ready;
    await this.collection.updateOne(
      { id: planet.id },
      { $set: { ...planet } },
      { upsert: true }
    );
    return planet;
  }

  async findAll() {
    await this.ready;
    return this.collection.find().toArray();
  }
}
