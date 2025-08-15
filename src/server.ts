import fastify from "fastify";
import cors from "@fastify/cors";
import { IDriverParams } from "./interfaces/IDriverParams";

const drivers = [
  { id: 1, name: "Max Verstappen" }
];

const teams = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercedes", base: "Brackley, United Kingdom"},
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" }
];

const server = fastify({ logger: true });
server.register(cors, {
  origin: "*"
});
server.get("/teams", async (req, res) => {
  res.type("application/json").code(200);
  return teams || [];
});
server.get("/drivers", async (req, res) => {
  res.type("application/json").code(200);
  return drivers || [];
});
server.get<{Params: IDriverParams }>("/drivers/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const driver = drivers.find(d => d.id === id);
  res.type("application/json").code(200);
  return driver || [];
});

server.listen({ port: 5000 }, () => console.log("Server running"));