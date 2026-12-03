import { Router } from "express";
import { parseId, validateComponent } from "../validation.js";

const router = Router();

let components = [
  { id: 1, name: "Ultrasonic Sensor HC-SR04", type: "Sensor", project: "Obstacle Rover", allocated: false },
  { id: 2, name: "OLED SSD1306", type: "Display", project: "Smart Meter", allocated: true },
  { id: 3, name: "ESP32 DevKit", type: "Microcontroller", project: "Telemetry Node", allocated: false },
];
let nextId = 4;

function findIndexOrRespond(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }

  const index = components.findIndex((c) => c.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Componenta nu exista" });
    return -1;
  }

  return index;
}

router.get("/", (req, res) => {
  res.json(components);
});

router.get("/:id", (req, res) => {
  const index = findIndexOrRespond(req, res);
  if (index === -1) return;
  res.json(components[index]);
});

router.post("/", (req, res) => {
  const { errors, data } = validateComponent(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }

  const created = { id: nextId++, ...data };
  components.push(created);
  res.status(201).json(created);
});

router.patch("/:id", (req, res) => {
  const index = findIndexOrRespond(req, res);
  if (index === -1) return;

  const { errors, data } = validateComponent(req.body ?? {}, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }

  components[index] = { ...components[index], ...data };
  res.json(components[index]);
});

router.delete("/:id", (req, res) => {
  const index = findIndexOrRespond(req, res);
  if (index === -1) return;

  components.splice(index, 1);
  res.status(204).end();
});

export default router;