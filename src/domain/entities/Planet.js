import { randomUUID } from "crypto";

export default class Planet {
  constructor({ id = randomUUID(), name, size }) {
    this.id = id;
    this.name = name;
    this.size = Number(size);
  }
}
