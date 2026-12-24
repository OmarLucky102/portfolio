/** Runs before the first paint, so a saved choice never flashes. */
export const lightsScript = `try{if(localStorage.lights==="on")document.documentElement.dataset.lights="on"}catch{}`;
