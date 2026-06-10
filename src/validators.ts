export function requireString(value: unknown, field: string, min = 1) {
  if (typeof value !== "string" || value.trim().length < min) {
    throw new Error(`Campo obrigatorio invalido: ${field}`);
  }
  return value.trim();
}

export function optionalString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}
