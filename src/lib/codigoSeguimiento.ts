// Código que recibe el cliente para revisar su orden en /seguimiento.
// Es aleatorio para que nadie pueda adivinar el de otra persona: 8 caracteres
// de un alfabeto de 31 (unos 850 mil millones de combinaciones). No usa 0, O,
// 1, I ni L para que no se confundan al escribirlo. Formato: K7Q4-9XM2.

const ALFABETO = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const LARGO = 8;

export function generarCodigoSeguimiento() {
  const caracteres: string[] = [];
  const bytes = new Uint8Array(1);

  while (caracteres.length < LARGO) {
    crypto.getRandomValues(bytes);
    // Descarta los valores que harían más probables algunas letras.
    if (bytes[0] >= 248) continue;
    caracteres.push(ALFABETO[bytes[0] % ALFABETO.length]);
  }

  return formatearCodigo(caracteres.join(""));
}

/** Deja el código como lo escribiría el cliente sin errores: "k7q4 9xm2" → "K7Q49XM2". */
export function normalizarCodigo(codigo: string) {
  return codigo.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/** "K7Q49XM2" → "K7Q4-9XM2" */
export function formatearCodigo(codigo: string) {
  const limpio = normalizarCodigo(codigo);
  return limpio.length === LARGO ? `${limpio.slice(0, 4)}-${limpio.slice(4)}` : limpio;
}
