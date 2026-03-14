import PlanetRepository from "../../domain/repositories/PlanetRepository.js";

export default class InMemoryPlanetRepository extends PlanetRepository {

  constructor() {
    super();
    this.planets = [];
  }

  async save(planet) {
    const index = this.planets.findIndex(p => p.id === planet.id);

    if (index >= 0) {
      this.planets[index] = planet;
    } else {
      this.planets.push(planet);
    }

    return planet;
  }

  async findAll() {
    return this.planets;
  }

}