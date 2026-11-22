// Ereignis, mit dem eine explodierende Qualle dem Hero-Porträt Bescheid gibt
export const JELLY_EXPLODE = "jelly-explode";

export type JellyExplodeDetail = {
    x: number,               // Bildschirmposition der Explosion
    y: number,
    size: number,            // Größe der Qualle in px
    colors: [string, string],
};
