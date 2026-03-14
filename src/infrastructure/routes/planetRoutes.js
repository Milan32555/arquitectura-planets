import { Router } from "express";

export default function planetRoutes(controller) {

  const router = Router();

  router.post("/planets", (req, res) => controller.create(req, res));

  router.get("/planets", (req, res) => controller.getAll(req, res));

  return router;

}
