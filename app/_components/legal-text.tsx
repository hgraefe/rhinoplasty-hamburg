import {Fragment} from "react";

// Webadressen (https://…) und E-Mail-Adressen im Fließtext werden zu klickbaren Links.
const LINK_PATTERN = /(https?:\/\/[^\s)]+[^\s).,;:]|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g;

/** Gibt Rechtstexte (Impressum, Datenschutz) mit Zeilenumbrüchen und klickbaren Links aus. */
export default function LegalText({text}: { text: string }) {
    const parts = text.split(LINK_PATTERN);
    return (
        <p className="whitespace-pre-line !text-left">
            {parts.map((part, i) => {
                if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
                const isMail = !part.startsWith("http");
                return (
                    <a key={i} href={isMail ? `mailto:${part}` : part}
                       {...(isMail ? {} : {target: "_blank", rel: "noopener noreferrer"})}
                       className={"underline decoration-gold-dark/50 underline-offset-4 hover:decoration-gold-dark break-words transition-colors"}>
                        {part}
                    </a>
                );
            })}
        </p>
    );
}
