import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Container } from "./ui";
import { whatsappLink } from "../data/translations";

export function Header({ t, lang, setLang, ids }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const languages = [
    { code: "pt", flag: "🇧🇷", label: "PT" },
    { code: "es", flag: "🇪🇸", label: "ES" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [lang]);

  const links = t.nav.map((label, index) => ({ label, href: `#${ids[index]}` }));

  return (
    <div className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-6">
      <Container className="px-0">
        <motion.header
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className={`rounded-full border px-4 transition-all duration-300 lg:px-5 xl:px-6 ${
            scrolled
              ? "glass-panel border-white/10 py-2.5 shadow-panel"
              : "border-white/8 bg-black/20 py-3.5 backdrop-blur-md"
          }`}
        >
          <div className="flex items-center justify-between gap-3 xl:gap-5">
            <a href={`#${ids[0]}`} className="min-w-0 shrink-0">
              <div>
                <div className={`truncate font-display leading-none text-sand transition-all duration-300 ${scrolled ? "text-[1.55rem]" : "text-[1.75rem] xl:text-2xl"}`}>
                  GourmetPro
                </div>
                <div className="hidden text-[9px] uppercase tracking-[0.24em] text-sand/55 xl:block">
                  {t.common.luxurySystem}
                </div>
              </div>
            </a>

            <nav className="hidden flex-1 items-center justify-center gap-4 xl:gap-5 2xl:flex">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap text-[13px] font-medium text-sand/78 transition hover:text-brass"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden shrink-0 items-center gap-2 xl:gap-3 lg:flex">
              <div className="relative rounded-full border border-white/10 bg-[#120f0d]/85 p-1.5 shadow-panel backdrop-blur-xl">
                <div
                  className={`pointer-events-none absolute top-1.5 h-[36px] w-[74px] rounded-full border border-white/25 bg-gradient-to-r from-[#f6ead0] via-[#d7b07a] to-[#9a6d3c] shadow-[0_10px_30px_rgba(154,109,60,0.28)] transition-all duration-300 ${
                    lang === "pt" ? "left-1.5" : "left-[77px]"
                  }`}
                />
                <div className="relative flex items-center">
                  {languages.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`relative z-10 flex w-[74px] items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                        lang === item.code ? "text-[#120f0d]" : "text-sand/72 hover:text-sand"
                      }`}
                    >
                      <span className="text-[13px] leading-none">{item.flag}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="relative overflow-hidden whitespace-nowrap rounded-full border border-[#ead8b7]/30 bg-gradient-to-r from-[#7c5732] via-[#d6b181] to-[#f2e0bf] px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#120f0d] shadow-[0_0_28px_rgba(214,177,129,0.22)] transition hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(214,177,129,0.3)] xl:px-5 xl:text-[12px] 2xl:px-6 2xl:text-[13px]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 hover:translate-x-full" />
                <span className="relative">{t.common.requestDemo}</span>
              </a>
            </div>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-sand lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle navigation"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {open ? (
            <div className="mt-4 rounded-3xl border border-white/10 bg-black/35 p-4 lg:hidden">
              <div className="relative mb-4 rounded-[1.25rem] border border-white/10 bg-[#120f0d]/80 p-1.5">
                <div
                  className={`pointer-events-none absolute top-1.5 h-[42px] w-[calc(50%-6px)] rounded-xl border border-white/25 bg-gradient-to-r from-[#f6ead0] via-[#d7b07a] to-[#9a6d3c] transition-all duration-300 ${
                    lang === "pt" ? "left-1.5" : "left-[calc(50%+1px)]"
                  }`}
                />
                <div className="relative flex items-center gap-1">
                  {languages.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`relative z-10 flex w-1/2 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold uppercase tracking-[0.18em] ${
                        lang === item.code ? "text-[#120f0d]" : "text-sand/72"
                      }`}
                    >
                      <span className="text-sm leading-none">{item.flag}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {links.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl border border-white/6 px-4 py-3 text-sm text-sand/78 transition hover:border-brass/30 hover:text-brass"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="mt-4 block rounded-full border border-[#ead8b7]/30 bg-gradient-to-r from-[#7c5732] via-[#d6b181] to-[#f2e0bf] px-5 py-3.5 text-center text-sm font-extrabold uppercase tracking-[0.14em] text-[#120f0d] shadow-[0_0_34px_rgba(214,177,129,0.24)]"
              >
                {t.common.requestDemo}
              </a>
            </div>
          ) : null}
        </motion.header>
      </Container>
    </div>
  );
}
