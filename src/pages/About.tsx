import {
  Briefcase,
  MapPin,
  Sparkles,
  ArrowRight,
  Code,
  Coffee,
  Rocket,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const QUICK_FACTS = [
  { label: "Based in", value: "The Gambia", icon: MapPin },
  { label: "Experience", value: "1+ years", icon: Briefcase },
  { label: "Focus", value: "Web & Product Design" },
  { label: "Availability", value: "Open to work" },
];

const SKILL_GROUPS = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "Python"],
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "Node.js", "Express", "Vite"],
  },
  {
    category: "Design & Tools",
    items: ["Figma", "Tailwind CSS", "Git"],
  },
];

// Edit these entries to keep your timeline up to date.
const JOURNEY = [
  {
    year: "2025",
    title: "Started my web development journey",
    description:
      "Turned my curiosity about how websites work into hands-on learning and built a foundation in the core web technologies.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    year: "2026 — Now",
    title: "Growing into a full-stack developer",
    description:
      "Exploring agentic software engineering while strengthening my frontend and backend skills, with the goal of becoming a well-rounded full-stack developer.",
    skills: ["Frontend", "Backend", "Agentic Software Engineering"],
  },
];

export default function About() {
  return (
    <section className="min-h-screen pt-28 pb-20 px-6 page-enter">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="reveal mb-14 max-w-2xl">
          <p className="inline-flex items-center rounded-full border border-accent-500/20 bg-accent-500/10 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-accent-400 mb-5">
            About me
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
            Who I Am
          </h1>
          <p className="text-ink-200 text-base sm:text-lg leading-relaxed max-w-xl">
            Developer, designer, and lifelong learner — turning ideas into
            thoughtful digital experiences.
          </p>
        </div>

        {/* Bio + Quick Facts */}
        <div className="grid md:grid-cols-5 gap-10 md:gap-14 mb-20">
          <div className="md:col-span-3 reveal">
            {/* Portrait */}
            <div className="relative group mb-8">
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-accent-500/15 to-accent-600/5 blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden border border-ink-600 group-hover:border-accent-500/30 transition-colors duration-500">
                <img
                  src="/images/omar-profile.jpg"
                  alt="Portrait of Omar Fatty"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="space-y-4 text-ink-200 leading-relaxed text-[17px]">
              <p>
                Hello! I'm{" "}
                <span className="text-white font-medium">Omar Fatty</span>, a
                developer and designer with a love for building things that live
                on the internet. My journey started with a simple curiosity about
                how websites work, and it quickly turned into a passion for
                creating polished, user-focused experiences.
              </p>
              <p>
                I specialize in building modern web applications using React,
                TypeScript, and a range of tools that help me ship fast and
                clean. Beyond code, I care deeply about design — typography,
                spacing, motion, and all the small details that make a product
                feel intentional.
              </p>
              <p>
                When I'm not at my desk, you'll find me exploring new design
                trends, contributing to open source, or chasing the perfect cup
                of coffee.
              </p>
            </div>

            {/* Highlights row */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { icon: Code, label: "Clean Code" },
                { icon: Sparkles, label: "Pixel Perfect" },
                { icon: Coffee, label: "Coffee Driven" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-ink-800/50 border border-ink-600/40"
                  >
                    <Icon size={20} className="text-accent-400" />
                    <span className="text-xs text-ink-200 font-medium text-center">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick facts card */}
          <div className="md:col-span-2 reveal">
            <Card className="overflow-hidden">
              <CardContent className="p-6 space-y-0">
                <div className="flex items-center gap-2 text-accent-400 mb-5">
                  <Sparkles size={16} />
                  <span className="text-sm font-mono">Quick Facts</span>
                </div>
                {QUICK_FACTS.map((fact, i) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-center justify-between gap-4 py-4 border-b border-ink-600/50 last:border-0 last:pb-0 first:pt-0"
                      style={{ transitionDelay: `${i * 60}ms` }}
                    >
                      <span className="text-ink-300 text-sm font-medium flex items-center gap-2">
                        {Icon && <Icon size={14} />}
                        {fact.label}
                      </span>
                      <span className="text-white text-sm text-right font-medium">
                        {fact.value}
                      </span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Skills */}
        <div className="reveal mb-20">
          <h2 className="text-2xl font-bold text-white mb-8">
            Skills &amp; Tools
          </h2>
         <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((group) => (
             <div
               key={group.category}
               className="rounded-2xl border border-ink-600/60 bg-ink-800/30 p-5"
             >
               <p className="text-accent-400 text-xs font-mono mb-4 uppercase tracking-wider">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div> 
        </div>

        {/* Journey timeline */}
        <div className="reveal mb-16">
          <div className="mb-9">
            <p className="text-accent-400 text-sm font-mono mb-3">My Journey</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              From first steps to what’s next
            </h2>
            <p className="text-ink-300">
              A snapshot of my growth as a developer, from 2025 to today.
            </p>
          </div>
          <div className="relative space-y-6">
            <div className="absolute left-4 top-5 bottom-5 w-px bg-gradient-to-b from-accent-500/60 via-ink-600 to-accent-500/20" />
            {JOURNEY.map((item, i) => (
              <article
                key={item.year}
                className="reveal relative pl-14"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="absolute left-0 top-5 z-10 w-8 h-8 rounded-full bg-ink-800 border border-accent-500/50 flex items-center justify-center shadow-[0_0_18px_rgba(16,185,129,0.12)]">
                  {i === JOURNEY.length - 1 ? (
                    <Rocket size={14} className="text-accent-400" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-accent-400" />
                  )}
                </div>
                <div className="rounded-2xl border border-ink-600/60 bg-ink-800/40 p-5 sm:p-6 hover:border-accent-500/30 transition-colors duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center rounded-full border border-accent-500/20 bg-accent-500/10 px-3 py-1 text-xs font-mono text-accent-400">
                      {item.year}
                    </span>
                    {i === JOURNEY.length - 1 && (
                      <span className="inline-flex items-center gap-2 text-xs text-ink-300">
                        <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                        In progress
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-ink-200 text-[15px] leading-relaxed mb-5">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="reveal text-center">
          <Button asChild size="lg">
            <Link to="/services">
              What I Can Do For You
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
