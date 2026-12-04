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

  if (body.allocated !== undefined) {
    if (typeof body.allocated !== "boolean") {
      errors.push("allocated trebuie sa fie true sau false");
    } else {
      data.allocated = body.allocated;
    }
  } else if (!partial) {
    data.allocated = false;
  }

  if (!partial || body.project_id !== undefined) {
    const p = body.project_id ?? null;
    if (p !== null && (!Number.isInteger(p) || p <= 0)) {
      errors.push("project_id trebuie sa fie un id valid sau null");
    } else {
      data.project_id = p;
    }
  }

  return { errors, data };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}