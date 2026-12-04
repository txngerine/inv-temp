"use client";

import { motion } from "framer-motion";

interface CoupleMember {
  name: string;
  role: "Bride" | "Groom";
  parents: string;
  parentsTitle: string;
}

const MEMBERS: CoupleMember[] = [
  {
    name: "Farhana",
    role: "Bride",
    parents: "Mr. Akbar A.U & Mrs. Jasmin Akbar",
    parentsTitle: "Daughter of",
  },
  {
    name: "Muhammed Razil",
    role: "Groom",
    parents: "Mr. Yahiya & Mrs. Ajeesha Yahiya",
    parentsTitle: "Son of",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Member({ member, delay }: { member: CoupleMember; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.1, ease, delay }}
      className="flex flex-col items-center text-center gap-4 flex-1 min-w-0"
    >
      <span className="text-[10px] tracking-[0.35em] uppercase font-sans font-semibold text-gold-400">
        The {member.role}
      </span>
      <h3 className="text-2xl sm:text-3xl font-heading font-light tracking-wide text-gold-100">
        {member.name}
      </h3>
      <div className="w-8 h-[1px] bg-gold-400/40"></div>
      <div className="flex flex-col items-center gap-1">
        <span className="text-[9px] tracking-[0.25em] uppercase font-sans text-gold-400/70">
          {member.parentsTitle}
        </span>
        <p className="text-sm font-sans font-light text-gold-200 max-w-[16rem]">
          {member.parents}
        </p>
      </div>
    </motion.div>
  );
}

export default function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative py-24 md:py-32 px-4 overflow-hidden bg-gradient-to-b from-emerald-deep/40 to-emerald-deep/90"
    >
      {/* Background glows */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full blur-[140px] bg-emerald-light/20 pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 rounded-full blur-[140px] bg-gold-400/5 pointer-events-none z-0"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Section Title */}
        <div className="text-center mb-14 md:mb-20 z-10 flex flex-col items-center">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gold-400 font-sans font-medium mb-2">
            Introducing
          </span>
          <h2 className="text-3xl md:text-5xl font-heading text-gold-100 tracking-wide font-light">
            Bride & Groom
          </h2>
          <div className="w-12 h-[1px] bg-gold-400/30 mt-4"></div>
        </div>

        {/* Arched couple portrait (echoes the arch of the printed invitation) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.3, ease }}
          className="relative z-10 mb-16 md:mb-24"
        >
          <div className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-gold-300/25"></div>
          <div className="relative w-64 sm:w-80 md:w-96 aspect-[3/4] rounded-t-[999px] rounded-b-2xl overflow-hidden border border-gold-300/40 shadow-2xl bg-emerald-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/couple.jpg"
              alt="Muhammed Razil & Farhana"
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-transparent to-transparent"></div>
            <span className="absolute bottom-6 inset-x-0 text-center font-heading text-2xl sm:text-3xl text-gold-100 tracking-wide">
              {/* Farhana <span className="text-gold-400 font-serif text-xl">&</span> Razil */}
            </span>
          </div>
        </motion.div>

        {/* Groom & Bride */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-6 w-full z-10">
          <Member member={MEMBERS[0]} delay={0} />
          <div className="flex md:flex-col items-center gap-3 md:pt-8 text-gold-400/60">
            <div className="h-[1px] w-10 md:h-10 md:w-[1px] bg-gold-400/30"></div>
            <span className="text-3xl font-serif italic">&</span>
            <div className="h-[1px] w-10 md:h-10 md:w-[1px] bg-gold-400/30"></div>
          </div>
          <Member member={MEMBERS[1]} delay={0.2} />
        </div>
      </div>
    </section>
  );
}
