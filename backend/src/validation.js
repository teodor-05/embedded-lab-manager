export const TYPES = ["Sensor", "Actuator", "Display", "Microcontroller"];
const MAX_NAME_LENGTH = 100;

export function validateComponent(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    if (typeof body.name !== "string" || body.name.trim() === "") {
      errors.push("name este obligatoriu");
    } else if (body.name.trim().length > MAX_NAME_LENGTH) {
      errors.push(`name are maximum ${MAX_NAME_LENGTH} de caractere`);
    } else {
      data.name = body.name.trim();
    }
  }

  if (!partial || body.type !== undefined) {
    const t = body.type ?? "Sensor";
    if (!TYPES.includes(t)) {
      errors.push(`type trebuie sa fie unul dintre: ${TYPES.join(", ")}`);
    } else {
      data.type = t;
    }
  }

  if (!partial || body.project !== undefined) {
    if (typeof body.project !== "string" || body.project.trim() === "") {
      errors.push("project este obligatoriu");
    } else {
      data.project = body.project.trim();
    }
  }

  if (body.allocated !== undefined) {
    if (typeof body.allocated !== "boolean") {
      errors.push("allocated trebuie sa fie true sau false");
    } else {
      data.allocated = body.allocated;
    }
  } else if (!partial) {
    data.allocated = false;
  }

  return { errors, data };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}