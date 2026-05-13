import { motion } from "framer-motion";

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, text, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <div className="mb-4 inline-flex rounded-full border border-brass/20 bg-brass/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-brass">
          {eyebrow}
        </div>
      ) : null}
      <h2 className="font-display text-4xl leading-tight text-sand sm:text-5xl">{title}</h2>
      {text ? <p className="mt-5 text-base leading-8 text-sand/72 sm:text-lg">{text}</p> : null}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
