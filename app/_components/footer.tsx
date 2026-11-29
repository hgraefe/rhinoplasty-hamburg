import MedflexWidget from "@/app/_components/medflex";
import {ArrowSmall, getTranslation} from "@/app/util";
import Link from "next/link";
import Image from "next/image";
import {Instagram} from "lucide-react";

export const INSTAGRAM_ACCOUNTS = [
    {handle: "dr.hendrikgraefe", url: "https://www.instagram.com/dr.hendrikgraefe/"},
    {handle: "asklepiosklinikstgeorg", url: "https://www.instagram.com/asklepiosklinikstgeorg/"},
];

// Kleine Spaltenüberschriften: moderne Schrift in Gold, damit die Sperrschrift gleichmäßig wirkt
const headingClass = "text-xs lg:text-sm uppercase tracking-[0.2em] font-semibold text-gold mb-4 [font-family:var(--font-body)]";
const linkClass = "underline decoration-light/30 underline-offset-4 hover:decoration-light transition-colors";

export default function Footer({lang}: { lang: string }) {
    return (
        <footer className={"relative overflow-hidden bg-primary text-light"}>
            <div aria-hidden
                 className={"absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(209,188,152,0.07),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgba(209,188,152,0.05),transparent_45%)]"}/>
            <div className={"relative grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center"}>
                {/* Kopfzeile */}
                <div className={"col-span-12 px-2 pt-10 pb-8 md:pt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-light/10"}>
                    <div className={"space-y-3"}>
                        <div className={"relative aspect-[1013/462] w-40 lg:w-52"}>
                            <Image src={"/assets/logo-graefe.webp"} alt={"Dr. Graefe – Rhinoplastik Hamburg"} fill
                                   className={"object-contain object-left"}/>
                        </div>
                        <p className={"text-light-sub !text-left"}>{getTranslation(lang, "footer-tagline")}</p>
                    </div>
                    <Link href={`/${lang}/kontakt`}
                          className={"group self-start md:self-auto btn btn-light"}>
                        {getTranslation(lang, "dr-graefe-cta-contact")}
                        <ArrowSmall className={"w-6 motion-safe:transition-transform group-hover:translate-x-1"}/>
                    </Link>
                </div>

                {/* Spalten */}
                <div className={"col-span-12 px-2 py-10 grid gap-8 md:grid-cols-2 lg:grid-cols-12"}>
                    <div className={"lg:col-span-3"}>
                        <h2 className={headingClass}>{getTranslation(lang, "footer-contact")}</h2>
                        <p className={"!text-left"}>
                            Dr. med. Hendrik Graefe<br/>
                            {getTranslation(lang, "address-department")}<br/>
                            Asklepios Klinik St. Georg<br/>
                            Lohmühlenstrasse 5<br/>
                            20099 Hamburg
                        </p>
                        <p className={"mt-3 !text-left"}>
                            <a href={"mailto:info@rhinoplasty-hamburg.de"} className={`${linkClass} break-all`}>
                                info@rhinoplasty-hamburg.de
                            </a>
                        </p>
                        <div className={"mt-4 flex flex-col items-start gap-2"}>
                            {INSTAGRAM_ACCOUNTS.map(account => (
                                <a key={account.handle} href={account.url} target={"_blank"} rel={"noopener noreferrer"}
                                   aria-label={`Instagram: @${account.handle}`}
                                   className={"group inline-flex items-center gap-3 rounded-full border border-gold/40 py-1.5 pl-1.5 pr-4 text-sm lg:text-base break-all hover:border-gold hover:bg-gold/10 motion-safe:transition-[border-color,background-color,transform] motion-safe:duration-300 motion-safe:hover:-translate-y-0.5"}>
                                    <span className={"grid size-8 shrink-0 place-items-center rounded-full bg-gold text-primary motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-110"}>
                                        <Instagram aria-hidden className={"size-4"}/>
                                    </span>
                                    @{account.handle}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className={"lg:col-span-4"}>
                        <h2 className={headingClass}>{getTranslation(lang, "footer-appointment")}</h2>
                        <MedflexWidget type={"medium"} lang={lang}/>
                    </div>
                    <div className={"lg:col-span-2"}>
                        <h2 className={headingClass}>{getTranslation(lang, "footer-legal-title")}</h2>
                        <nav className={"flex flex-col gap-1"}>
                            <Link href={`/${lang}/impressum`} className={linkClass}>
                                {getTranslation(lang, "footer-legal-imprint")}
                            </Link>
                            <Link href={`/${lang}/datenschutz`} className={linkClass}>
                                {getTranslation(lang, "footer-legal-data-security")}
                            </Link>
                        </nav>
                    </div>
                    <div className={"lg:col-span-3"}>
                        <h2 className={headingClass}>{getTranslation(lang, "footer-memberships")}</h2>
                        <div className={"flex flex-col gap-4 max-w-60"}>
                            <a href={"https://rhinoplastysociety.eu/"} target={"_blank"} rel={"noopener noreferrer"}
                               className={"block opacity-90 hover:opacity-100 motion-safe:transition-[opacity,transform] hover:-translate-y-0.5"}>
                                <Image className={"w-full h-auto"} src={"/assets/RSE-Logo.png"}
                                       alt={"Rhinoplasty Society of Europe"} width={1000} height={200}/>
                            </a>
                            <a href={"https://eafps.org/"} target={"_blank"} rel={"noopener noreferrer"}
                               className={"block opacity-90 hover:opacity-100 motion-safe:transition-[opacity,transform] hover:-translate-y-0.5"}>
                                <Image className={"w-full h-auto"} src={"/assets/EAFPS-Logo.png"}
                                       alt={"European Academy of Facial Plastic Surgery"} width={800} height={170}/>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Fußzeile */}
                <div className={"col-span-12 px-2 py-5 border-t border-light/10 flex flex-col sm:flex-row justify-between gap-2 text-sm text-light-sub"}>
                    <span>© {new Date().getFullYear()} Dr. med. Hendrik Graefe</span>
                    <span>Asklepios Klinik St. Georg · Hamburg</span>
                </div>
            </div>
        </footer>
    )
}
