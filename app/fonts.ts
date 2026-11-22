import {Afacad, Nunito} from "next/font/google";

// next/font lädt die Schriften beim Build herunter und hostet sie selbst –
// Besucher stellen keine Verbindung zu Google-Servern her (DSGVO).
export const afacad = Afacad({subsets: ["latin"]});
export const nunito = Nunito({subsets: ["latin"], variable: "--font-nunito"});
