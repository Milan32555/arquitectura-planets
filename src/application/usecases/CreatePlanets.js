import Planet from "../../domain/entities/Planet.js";

export default class CreatePlanet 
{

  constructor(planetRepository)
{
    this.planetRepository = planetRepository;
  }

  async execute({ name, size }) 
  {
    const planet = new Planet({ name, size });
    return await this.planetRepository.save(planet);
  }

}