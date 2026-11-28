import {Bodoni_Moda, DM_Sans} from "next/font/google";

// next/font lädt die Schriften beim Build herunter und hostet sie selbst –
// Besucher stellen keine Verbindung zu Google-Servern her (DSGVO).

// Überschriften und Zitate: elegante Serifenschrift mit Beauty-Bezug
export const headingFont = Bodoni_Moda({subsets: ["latin"], style: ["normal", "italic"], variable: "--font-heading"});
// Fließtext, Navigation, Buttons: moderne, gut lesbare Schrift
export const bodyFont = DM_Sans({subsets: ["latin"], style: ["normal", "italic"], variable: "--font-body"});
