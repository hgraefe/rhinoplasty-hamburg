import {ReactNode} from "react";
import {Instagram, Mail, MapPin, MessageCircle, Phone} from "lucide-react";
import {INSTAGRAM_ACCOUNTS} from "@/app/_components/footer";
import MedflexWidget from "@/app/_components/medflex";
import Reveal from "@/app/_components/reveal";
import Kicker from "@/app/_components/kicker";
import {ArrowSmall, getTranslation} from "@/app/util";

const GRID = "grid grid-cols-s gap-[5px] md:grid-cols-md md:gap-4 lg:grid-cols-lg lg:gap-5 xl:grid-cols-xl justify-center";
const MAPS_URL = "https://www.google.com/maps/place/Asklepios+Klinik+St.+Georg+-+Hals-Nasen-Ohren-Heilkunde,+Kopf-+und+Halschirurgie,+Plastische+Operationen/@53.5598239,10.0148337,641m/data=!3m2!1e3!5s0x47b18f2ef8b7bdbf:0xbc5aae878268930a!4m6!3m5!1s0x47b18f9d5a79d3a1:0xc8ca2afc6a7c7169!8m2!3d53.5592522!4d10.0174593!16s%2Fg%2F11rq_3dpyl";

function ContactCard({icon, title, children}: { icon: ReactNode, title: ReactNode, children: ReactNode }) {
    return (
        <article className={"group h-full rounded-2xl border border-primary/10 bg-white/60 p-5 lg:p-6 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 hover:-translate-y-1 hover:shadow-xl"}>
            <div className={"flex items-center gap-3"}>
                <span className={"grid size-10 place-items-center rounded-full bg-primary text-light motion-safe:transition-transform group-hover:scale-110"}>
                    {icon}
                </span>
                <h2 className={"text-xl lg:text-2xl font-bold"}>{title}</h2>
            </div>
            <div className={"mt-4 space-y-2"}>{children}</div>
        </article>
    )
}

const linkClass = "group/link inline-flex items-center gap-2 font-bold underline decoration-primary/30 underline-offset-4 hover:decoration-gold-dark transition-colors duration-300";

export default function Contact({lang}: { lang: string }) {
    return (
        <main className={"flex flex-col flex-grow"}>
            {/* ---------- Kopfbereich ---------- */}
            <section className={"relative overflow-hidden bg-primary text-light"}>
                <div aria-hidden
                     className={"absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(209,188,152,0.08),transparent_55%)]"}/>
                <div className={`${GRID} relative`}>
                    <div className={"col-span-12 px-2 py-10 lg:py-14 space-y-4 max-w-3xl"}>
                        <Reveal immediate><Kicker dark>Dr. med. Hendrik Graefe</Kicker></Reveal>
                        <Reveal immediate delay={100}>
                            <h1 className={"text-4xl lg:text-5xl font-bold"}>{getTranslation(lang, "home-header-navbar-contact")}</h1>
                        </Reveal>
                        <Reveal immediate delay={200}>
                            <p className={"text-light-sub !text-left"}>{getTranslation(lang, "contact-hero-text")}</p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ---------- Kontaktwege ---------- */}
            <section className={`${GRID} py-10 lg:py-14`}>
                <div className={"col-span-12 px-2 grid gap-4 lg:gap-6 md:grid-cols-2 lg:grid-cols-3"}>
                    <Reveal className={"h-full"}>
                        <ContactCard icon={<MapPin aria-hidden className={"size-5"}/>}
                                     title={getTranslation(lang, "contact-address-title")}>
                            <p className={"!text-left"}>
                                Dr. med. Hendrik Graefe<br/>
                                Asklepios Klinik St. Georg<br/>
                                {getTranslation(lang, "address-department")}<br/>
                                Lohmühlenstrasse 5<br/>
                                20099 Hamburg
                            </p>
                            <a className={linkClass} target={"_blank"} rel={"noopener noreferrer"} href={MAPS_URL}>
                                {getTranslation(lang, "contact-directions")}
                                <ArrowSmall className={"w-5 motion-safe:transition-transform group-hover/link:translate-x-1"}/>
                            </a>
                        </ContactCard>
                    </Reveal>
                    <Reveal delay={100} className={"h-full"}>
                        <ContactCard icon={<Phone aria-hidden className={"size-5"}/>}
                                     title={getTranslation(lang, "contact-phone-card-title")}>
                            <p className={"!text-left"}>{getTranslation(lang, "contact-phone-text")}</p>
                            <a href={"tel:+49401818852233"} className={`${linkClass} text-xl lg:text-2xl`}>040 181885-2233</a>
                        </ContactCard>
                    </Reveal>
                    <Reveal delay={200} className={"h-full md:col-span-2 lg:col-span-1"}>
                        <ContactCard icon={<Mail aria-hidden className={"size-5"}/>} title={"Mail"}>
                            <p className={"!text-left"}>{getTranslation(lang, "contact-mail-text")}</p>
                            <a href={"mailto:info@rhinoplasty-hamburg.de"} className={`${linkClass} break-all`}>
                                info@rhinoplasty-hamburg.de
                            </a>
                            {INSTAGRAM_ACCOUNTS.map(account => (
                                <a key={account.handle} href={account.url} target={"_blank"} rel={"noopener noreferrer"}
                                   className={`${linkClass} mt-1 break-all`}>
                                    <Instagram aria-hidden className={"size-5 shrink-0"}/>
                                    @{account.handle}
                                </a>
                            ))}
                        </ContactCard>
                    </Reveal>
                </div>

                {/* ---------- Messenger ---------- */}
                <Reveal className={"col-span-12 px-2 mt-4 lg:mt-6"}>
                    <div className={"relative overflow-hidden rounded-2xl border border-primary/10 bg-light text-primary p-6 lg:p-8 grid lg:grid-cols-2 gap-6 items-center"}>
                        <div aria-hidden
                             className={"absolute -left-16 -bottom-20 size-64 rounded-full bg-gold/10 blur-3xl"}/>
                        <div className={"relative space-y-2"}>
                            <div className={"flex items-center gap-3"}>
                                <span className={"grid size-10 place-items-center rounded-full bg-primary text-light"}>
                                    <MessageCircle aria-hidden className={"size-5"}/>
                                </span>
                                <h2 className={"text-2xl lg:text-3xl font-bold"}>{getTranslation(lang, "contact-messenger-title")}</h2>
                            </div>
                            <p className={"text-primary/75 !text-left"}>{getTranslation(lang, "contact-messenger-text")}</p>
                        </div>
                        <div className={"relative lg:justify-self-end"}>
                            <MedflexWidget type={"small"} lang={lang} tone={"light"}/>
                        </div>
                    </div>
                </Reveal>
            </section>
        </main>
    )
}
