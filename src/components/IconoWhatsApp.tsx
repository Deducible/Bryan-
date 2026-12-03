// Mismo ícono que usa el botón de WhatsApp de la portada.
export default function IconoWhatsApp({ tamano = 20 }: { tamano?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.1-4.6A9 9 0 1 1 21 12z" />
    </svg>
  );
}
