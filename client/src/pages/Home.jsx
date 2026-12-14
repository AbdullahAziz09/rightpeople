import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CubeIcon from "../components/CubeIcon";
import FlipCard from "../components/FlipCard";
import CategoryDropdown from "../components/CategoryDropdown";
import {
  ArrowUpRight,
  Search,
  ShieldCheck,
  Users2,
  MessagesSquare,
  Briefcase,
  FileSignature,
  Target,
  LineChart,
  ClipboardList,
  ListChecks,
  Handshake,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import TestimonialsSection from "../components/TestimonialsSection";
import FAQSection from "../components/FAQSection";
import CTASection from "../components/CTASection";
import TiltCard from "../components/TiltCard";
import {
  coreValues,
  whyChooseUs,
  services,
  howWeWork,
  stats,
  heroCategories,
  audienceCards,
} from "../data/content";

const highlightIcons = [Search, ShieldCheck, MessagesSquare, Users2];
const serviceIcons = [Briefcase, FileSignature, Target, LineChart];
const processIcons = [ClipboardList, Search, ListChecks, Handshake];
const highlights = [
  { title: "Strategic Talent Search", description: "Focused sourcing guided by the role, not a generic candidate pool." },
  { title: "Candidate Screening", description: "Every profile is checked against the role's core requirements first." },
  { title: "Clear Communication", description: "Honest expectations and plain updates throughout the process." },
  { title: "Long-Term Partnerships", description: "We aim to stay your recruitment partner, not a one-time provider." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(63,168,102,0.35),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(63,168,102,0.25),transparent_40%)]" />
        <div className="section relative z-10 py-20 sm:py-28">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <span className="eyebrow bg-white/10 text-brand-200">
                Domestic &amp; Corporate Staffing in the UAE
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                One Agency for Your{" "}
                <span className="text-brand-400">Home</span> and Your{" "}
                <span className="text-brand-400">Business</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-300 sm:text-lg">
                Right People helps UAE families find maids, cleaners, and
                drivers, and helps companies recruit skilled staff, with
                clear terms and fast support.
              </p>
            </Reveal>
          </div>

          {/* Category selector */}
          <Reveal delay={0.3} className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-3">
            {heroCategories.map((cat) => (
              <CategoryDropdown key={cat.label} label={cat.label} options={cat.options} />
            ))}
          </Reveal>

          {/* Audience cards */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {audienceCards.map((card, i) => (
              <Reveal key={card.title} delay={0.4 + i * 0.1}>
                <TiltCard className="flex h-full flex-col overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="h-44 w-full object-cover sm:h-52"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-white">{card.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">
                      {card.description}
                    </p>
                    <Link to="/request-talent" className="btn-primary mt-5 self-start">
                      {card.cta} <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.6} className="mt-16 w-full">
            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-3xl font-extrabold text-white sm:text-4xl">{s.value}</p>
                  <p className="mt-1 text-xs text-ink-400 sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="section py-20 sm:py-28">
        <SectionHeading
          eyebrow="What We Bring"
          title="Built On a Few Simple Principles"
          description="Every search we run is guided by the same core commitments to employers and candidates alike."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: 1400 }}>
          {highlights.map((h, i) => {
            const Icon = highlightIcons[i];
            return (
              <Reveal key={h.title} delay={i * 0.08}>
                <motion.div
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateY: [-6, 6, -6], rotateX: [1, -1, 1], y: [0, -6, 0] }}
                  transition={{
                    duration: 6 + i * 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4,
                  }}
                >
                  <TiltCard className="group relative h-full overflow-hidden rounded-2xl bg-white p-6 shadow-card ring-1 ring-ink-100 transition-shadow hover:shadow-soft">
                    <span className="pointer-events-none absolute -right-2 -top-4 text-6xl font-extrabold text-ink-50 transition-colors group-hover:text-brand-50">
                      0{i + 1}
                    </span>

                    <CubeIcon icon={Icon} size={56} />

                    <h3 className="relative mt-5 text-base font-bold text-ink-900">{h.title}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-ink-500">{h.description}</p>

                    <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-2 ring-brand-400/40 transition-opacity duration-300 group-hover:opacity-100" />
                  </TiltCard>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* About / Approach */}
      <section className="bg-ink-50 py-20 sm:py-28">
        <div className="section">
          <SectionHeading
            eyebrow="Our Approach"
            title="Better Hiring Starts with Better Understanding"
            description="We treat recruitment as a relationship, not a transaction — here's what guides every search we run."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {coreValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} className="h-full">
                <FlipCard index={i} title={v.title} description={v.description} image={v.image} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A Recruitment Partner Focused on the Right Fit"
          align="left"
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-ink-100 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="h-full bg-white p-8">
                <span className="text-sm font-extrabold text-brand-200">{item.step}</span>
                <h3 className="mt-3 text-base font-bold text-ink-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-ink-950 py-20 sm:py-28">
        <div className="section">
          <SectionHeading
            dark
            eyebrow="Our Services"
            title="Recruitment Support Built Around Your Needs"
            description="From single critical hires to long-term workforce planning."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {services.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <Reveal key={s.title} delay={i * 0.08}>
                  <TiltCard className="h-full rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 transition-colors hover:bg-white/10">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-300">{s.description}</p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.3} className="mt-10 flex justify-center">
            <Link to="/services" className="btn bg-white text-ink-900 hover:bg-ink-100">
              Explore All Services <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Image feature */}
      <section className="section py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-200 to-brand-50 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="Recruitment consultants reviewing candidates together"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card ring-1 ring-ink-100"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Behind Every Hire</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              A Team That Actually Gets to Know Your Business
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              We spend time understanding the role, the team, and the
              culture before we ever reach out to a candidate — so every
              introduction we make is one worth your time.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-600">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                Dedicated point of contact for every search
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                Transparent updates at every stage
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                Candidates screened against real role requirements
              </li>
            </ul>
            <Link to="/about" className="btn-primary mt-8 inline-flex">
              Learn More About Us <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <TestimonialsSection />

      {/* How We Work */}
      <section className="bg-ink-50 py-20 sm:py-28">
        <div className="section">
          <SectionHeading eyebrow="How We Work" title="A Clear, Four-Step Process" />
          <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent lg:block" />
            {howWeWork.map((item, i) => {
              const Icon = processIcons[i];
              return (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div className="relative">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
                      <Icon size={26} />
                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-extrabold text-brand-600 ring-1 ring-brand-100">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-ink-900">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FAQSection />
      <CTASection />
    </>
  );
}
