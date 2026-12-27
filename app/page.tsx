import Image from "next/image";
import { Download, Mail } from "lucide-react";
import { Github, Linkedin } from "lucide-react";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import { site, about, highlights, skills, projects, experience, education, achievements } from "@/data/site";

const Tags = ({ list }: { list: string }) => <ul className="flex flex-wrap gap-2">{list.split(", ").map(t => <li key={t} className="tag">{t}</li>)}</ul>;
const out = { target: "_blank", rel: "noopener noreferrer" };

export default function Page() {
  const extra = Object.entries(achievements).filter(([, v]) => v.length);
  return (<>
    <Nav />
    <main>
      <div id="home" className="relative scroll-mt-16 overflow-hidden">
        <div aria-hidden className="glow absolute -top-40 right-0 h-[34rem] w-[34rem] rounded-full bg-[#2563EB]/30 blur-[120px]" />
        <section className="relative grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">Hi, I'm Adil Sher</h1>
            <p className="mt-5 text-lg font-semibold text-[#38BDF8]">{site.headline}</p>
            <p className="mt-5 max-w-2xl leading-8 text-slate-300">{site.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a className="btn primary" href="#projects">View Projects</a>
              <a className="btn ghost" href={site.resume} download="Adil_Sher_Resume.pdf"><Download size={18} />Download Resume</a>
              <a className="btn ghost" href="#contact"><Mail size={18} />Contact Me</a>
              <a className="btn ghost !p-3" href={site.github} aria-label="GitHub" {...out}><Github /></a>
              <a className="btn ghost !p-3" href={site.linkedin} aria-label="LinkedIn" {...out}><Linkedin /></a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs rounded-[2rem] bg-linear-to-br from-[#2563EB] to-[#38BDF8] p-1 shadow-[0_0_80px_-20px_#38BDF8]">
            <Image src="/profile.jpg" alt="Portrait of Adil Sher" width={800} height={1067} priority sizes="320px" className="rounded-[1.8rem]" />
          </div>
        </section>
      </div>

      <section id="about"><h2>About Me</h2>
        <Reveal className="grid gap-4 md:grid-cols-4">
          <div className="card space-y-4 leading-8 text-slate-300 md:col-span-2 md:row-span-2">{about.map(p => <p key={p}>{p}</p>)}</div>
          {highlights.map(h => <div key={h} className="card flex items-center text-xl font-bold">{h}</div>)}
        </Reveal>
      </section>

      <section id="skills"><h2>Technical Skills</h2>
        <Reveal className="grid gap-4 md:grid-cols-3">
          {Object.entries(skills).map(([k, v], i) => <div key={k} className={`card ${i === 0 ? "md:col-span-2" : ""}`}><h3 className="mb-4 font-bold">{k}</h3><Tags list={v} /></div>)}
        </Reveal>
      </section>

      <section id="projects"><h2>Featured Projects</h2>
        <Reveal className="grid gap-5 lg:grid-cols-3">
          {projects.map(p => <article key={p.title} className="card flex flex-col gap-5 transition hover:-translate-y-1 hover:border-[#38BDF8]/60 hover:shadow-[0_0_40px_-12px_#2563EB]">
            <h3 className="text-2xl font-bold">{p.title}</h3>
            <p className="leading-7 text-slate-300">{p.text}</p>
            <Tags list={p.tech} />
            <div className="mt-auto flex flex-wrap gap-4 font-semibold text-[#38BDF8]">{Object.entries(p.links).map(([k, v]) => <a key={k} href={v} className="hover:underline" {...out}>{k}</a>)}</div>
          </article>)}
        </Reveal>
      </section>

      <section id="experience"><h2>Experience</h2>
        <div className="border-l-2 border-[#2563EB] pl-6">
          <h3 className="text-xl font-bold">{experience.role}</h3>
          <p className="text-[#38BDF8]">{experience.org}</p>
          <p className="text-sm text-slate-400">{experience.when}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">{experience.points.map(p => <li key={p}>{p}</li>)}</ul>
        </div>
      </section>

      <section id="education"><h2>Education</h2>
        <div className="card"><h3 className="text-xl font-bold">{education.degree}</h3><p className="mt-2 text-slate-300">{education.college}</p><p className="mt-2 text-[#38BDF8]">{education.when}</p></div>
      </section>

      {extra.length > 0 && <section id="achievements"><h2>Achievements and Learning</h2>
        <div className="grid gap-4 md:grid-cols-3">{extra.map(([k, v]) => <div key={k} className="card"><h3 className="mb-3 font-bold">{k}</h3><ul className="space-y-2">{v.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
      </section>}

      <section id="contact" className="grid gap-10 md:grid-cols-2">
        <div><h2>Let's Connect</h2>
          <p className="leading-8 text-slate-300">I'm always interested in learning, collaborating, and working on exciting software and AI projects. Feel free to connect with me.</p>
          <ul className="mt-6 space-y-3 break-all text-[#38BDF8]">
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.linkedin} {...out}>LinkedIn</a></li>
            <li><a href={site.github} {...out}>GitHub</a></li>
            {site.leetcode && <li><a href={site.leetcode} {...out}>LeetCode</a></li>}
          </ul>
        </div>
        <Contact />
      </section>
    </main>
    <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">© {new Date().getFullYear()} {site.name}</footer>
  </>);
}
