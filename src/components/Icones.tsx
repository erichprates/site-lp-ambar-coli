type P = { className?: string };

export function IconeWhatsApp({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24ZM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.47Z" />
    </svg>
  );
}

export function IconeSeta({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconeFechar({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconeMais({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

// Ícones de lazer desenhados no traço dos ícones da marca (linha arredondada, peso constante).
const LAZER: Record<string, React.ReactNode> = {
  piscina: (<><path d="M3 17c2 0 2 1.5 4.5 1.5S10 17 12 17s2 1.5 4.5 1.5S19 17 21 17" /><path d="M3 21c2 0 2 1.5 4.5 1.5" transform="translate(0 -1)" /><path d="M8 14V6a2 2 0 0 1 4 0M14 14V6a2 2 0 0 1 4 0M8 10h6" /></>),
  raia: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M3 14h18" strokeDasharray="2 3" /></>),
  spa: (<><path d="M12 20c-4 0-7-2.5-7-6 3 0 5 1 7 3.5C14 15 16 14 19 14c0 3.500-3 6-7 6Z" /><path d="M12 15c-1.500-2-1.500-6 0-9 1.500 3 1.500 7 0 9Z" /></>),
  gourmet: (<><path d="M5 11h14a7 7 0 0 1-14 0Z" /><path d="M9 18l-1.500 3M15 18l1.500 3M9 4c0 1.500 1 1.500 1 3M13 4c0 1.500 1 1.500 1 3" /></>),
  taca: (<><path d="M7 4h10l-.6 5a4.400 4.400 0 0 1-8.800 0L7 4Z" /><path d="M12 13.500V20M8.500 20h7" /></>),
  academia: (<><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" /></>),
  cinema: (<><rect x="3" y="5" width="18" height="12" rx="1.500" /><path d="M8 21h8M10.500 9.500v4l3.500-2-3.500-2Z" /></>),
  jogos: (<><circle cx="12" cy="12" r="8.500" /><circle cx="12" cy="10" r="3" /><path d="M11 9.300c.600-.800 2-.300 1.300.700-.900.500-.900 1.300-.900 1.300h1.400" strokeWidth="1" /></>),
  brinquedoteca: (<><rect x="4" y="11" width="7" height="8" rx="1" /><rect x="13" y="11" width="7" height="8" rx="1" /><rect x="8.500" y="4" width="7" height="7" rx="1" /></>),
  playground: (<><path d="M4 20 12 5l8 15M9 10.500h6M10 20v-5M14 20v-5M10 15h4" /></>),
  deck: (<><path d="M3 8h18M3 12h18M3 16h18" /><path d="M7 20c1.500 0 1.500 1 3 1s1.500-1 3-1 1.500 1 3 1" /></>),
  sauna: (<><path d="M5 20h14M7 20v-6h10v6" /><path d="M9 10c0-2 1.500-2 1.500-4M13.500 10c0-2 1.500-2 1.500-4" /></>),
  arlivre: (<><circle cx="12" cy="5" r="2" /><path d="M12 7v7M8 10l4-1 4 1M12 14l-3 6M12 14l3 6" /></>),
};

export function IconeLazer({ nome, className = "h-6 w-6" }: P & { nome: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {LAZER[nome] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}

export function IconeInstagram({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}
