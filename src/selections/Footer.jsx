'use client'
import { mySocials } from "../constants/data";
import { useLanguage } from "../context/language";
import { translations } from "../constants/translations";

/** Minimal five-petal flower sprouting from the top of the wordmark's "I". */
const FlowerOrnament = () => (
    <svg
        viewBox="0 0 64 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute left-1/2 bottom-[0.61em] w-[0.44em] h-[0.6em] -translate-x-[38%]"
        aria-hidden="true"
    >
        <path
            d="M26 88 C25 73 27 60 33 47"
            stroke="currentColor"
            strokeWidth="4.2"
            strokeLinecap="round"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            fill="currentColor"
            d="M27.4 20.5 C23.2 12.2 28.5 3.8 36.2 7.2 C41.4 9.5 41.2 16.5 39.2 21.3 C44.5 17.5 52.8 18.8 53.6 25.4 C54.3 31.3 47.7 34.4 42.3 34.8 C47.6 38.4 51.8 45.6 46.5 50.6 C41.6 55.2 35.1 50.5 32.8 45.6 C29.8 50.2 22.8 52.4 18.9 47.6 C15.1 42.9 18.8 36.5 23.6 33.9 C17.6 33.4 12.5 28.2 15.1 22.3 C17.4 17.1 23.5 17.8 27.4 20.5 Z M36.8 24.4 C33.8 22.8 29.7 24.6 28.4 28.2 C27.1 31.8 28.9 35.8 31.9 37.3 C34.9 38.9 39.0 37.1 40.3 33.5 C41.6 29.9 39.8 25.9 36.8 24.4 Z"
        />
    </svg>
);

const Footer = () => {
    const date = new Date();
    const { lang } = useLanguage();
    const t = translations[lang].footer;

    return (
        <footer id="footer" className="c-space cv-auto pt-4">
            <div className="mb-6 bg-linear-to-r from-transparent via-neutral-700 to-transparent h-px w-full" />

            <div className="flex flex-wrap items-center justify-between gap-5 pb-6 text-sm text-neutral-400">
                <div className="flex gap-2">
                    <p>{t.terms}</p>
                    <p>|</p>
                    <p>{t.privacy}</p>
                </div>
                <div className="flex gap-3">
                    {mySocials.map((social, index) => (
                        <a href={social.href} key={index} target="_blank" rel="noreferrer" title={social.name}>
                            <img src={social.icon} className="w-5 h-5 object-cover" alt={social.name} loading="lazy" decoding="async" />
                        </a>
                    ))}
                </div>
                <p>{t.rights(date.getFullYear())}</p>
            </div>

            <div
                className="w-full overflow-hidden select-none pointer-events-none pt-6 sm:pt-10 md:pt-14"
                style={{
                    containerType: "inline-size",
                    maskImage: "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.9) 46%, rgba(0, 0, 0, 0) 97%)",
                    WebkitMaskImage: "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.9) 46%, rgba(0, 0, 0, 0) 97%)",
                }}
                aria-hidden="true"
            >
                <p className="w-full text-center font-bold uppercase tracking-[-0.02em] leading-[0.82] whitespace-nowrap text-white/22 text-[clamp(1.75rem,10.2cqw,8.25rem)] pt-[0.44em]">
                    Faried{" "}
                    <span className="relative inline-block">
                        I
                        <FlowerOrnament />
                    </span>
                    skandar
                </p>
            </div>
        </footer>
    );
};

export default Footer;