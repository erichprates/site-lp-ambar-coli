type ComLenis = { __lenis?: { stop: () => void; start: () => void } };

export function travarRolagem(travar: boolean) {
  const w = window as unknown as ComLenis;
  document.documentElement.style.overflow = travar ? "hidden" : "";
  if (travar) w.__lenis?.stop();
  else w.__lenis?.start();
}
