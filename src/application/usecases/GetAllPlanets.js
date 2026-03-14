export default class GetAllPlanets {

  constructor(planetRepository) 
  {
    this.planetRepository = planetRepository;
  }

  async execute() 
  {
    return await this.planetRepository.findAll();
  }

}