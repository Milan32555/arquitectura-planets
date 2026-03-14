export default class PlanetController {

  constructor({ createPlanet, getAllPlanets }) 
  {
    this.createPlanet = createPlanet;
    this.getAllPlanets = getAllPlanets;
  }

  async create(req, res) 
  {
    try {
      const planet = await this.createPlanet.execute(req.body);
      res.status(201).json(planet);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req, res) 
  {
    try 
    {
      const planets = await this.getAllPlanets.execute();
      res.status(200).json(planets);
    } catch (err) 
    {
      res.status(500).json({ error: err.message });
    }
  }

}