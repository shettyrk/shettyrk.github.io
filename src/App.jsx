import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Download, Lock, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import Header from './Header.jsx'
import TenantMap from './TenantMap.jsx'
import LatencyRace from './LatencyRace.jsx'
import ContactForm from './ContactForm.jsx'
import { TechIcon } from './icons.jsx'
import { cases, exploring, highlights, interests, jobs, links, live, projects, skills } from './data.js'

// Slides up on arrival. It never hides content, so the page still reads if animation fails.
const Rise = ({ children, className }) => (
  <motion.div className={className} initial={{ y: 28 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '0px 0px -60px' }} transition={{ duration: 0.5, ease: 'easeOut' }}>
    {children}
  </motion.div>
)

const Section = ({ id, title, panel, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={panel ? 'bg-panel' : ''}>
    <div className="wrap py-20 sm:py-28">
      <h2 id={`${id}-title`} className="mb-10 text-3xl font-bold sm:mb-14 sm:text-[42px] sm:leading-tight">{title}</h2>
      {children}
    </div>
  </section>
)

const Dots = ({ items, className = '' }) => <ul className={`dots space-y-2 ${className}`}>{items.map(i => <li key={i}>{i}</li>)}</ul>
const Out = ({ href, children }) => <a className="link" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={18} aria-hidden="true" /></a>
const Resume = ({ main }) => <a className={`btn ${main ? 'btn-main' : ''}`} href={links.resume} download><Download size={18} aria-hidden="true" />Download Resume</a>

function Counter({ from = 0, to, prefix = '', suffix }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [n, setN] = useState(to)
  useEffect(() => {
    if (!seen || reduced) return
    const run = animate(from, to, { duration: 1.3, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) })
    return () => { run.stop(); setN(to) }
  }, [seen, reduced, from, to])
  return <span ref={ref} className="tabular-nums">{prefix}{n}{suffix}</span>
}

function Project({ p }) {
  const [open, setOpen] = useState(false)
  const id = p.name.replace(/\W+/g, '-').toLowerCase()
  return (
    <article className="flex h-full flex-col rounded-2xl border border-rule bg-bg p-6 transition-colors hover:border-accent-ink sm:p-8">
      <p className="text-soft">{p.kind}{p.status && <>, <span className="font-medium text-accent-ink">{p.status.toLowerCase()}</span></>}</p>
      <h3 className="mt-2 text-2xl font-bold">{p.name}</h3>
      <p className="mt-3 text-soft">{p.text}</p>
      <p className="mt-5 font-mono text-sm leading-relaxed">{p.tech.join(', ')}</p>
      <div className="flex flex-wrap items-center gap-x-6 pt-5">
        <button type="button" className="link" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? 'Hide features' : 'Show features'}<ChevronDown size={18} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {p.url && <Out href={p.url}>View on GitHub</Out>}
        {p.status === 'Private repository' && <span className="inline-flex items-center gap-1.5 text-soft"><Lock size={16} aria-hidden="true" />Code is private</span>}
      </div>
      <motion.div id={id} initial={false} animate={{ height: open ? 'auto' : 0 }} className="overflow-hidden" inert={!open}>
        {p.featuresTitle && <p className="pt-4 font-semibold">{p.featuresTitle}</p>}
        <Dots items={p.features} className="pt-4" />
      </motion.div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <Header />
      <main id="main">
        <section id="home" className="wrap grid items-center gap-12 py-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-4xl font-bold leading-[1.06] sm:text-[56px]">Hi, I'm Ramakrishna Shetty.</h1>
            <p className="mt-5 text-lg font-semibold text-accent-ink sm:text-xl">Java Backend Developer, Full Stack Developer and Team Lead</p>
            <p className="mt-5 max-w-[34ch] text-xl sm:text-2xl">Building scalable applications, solving complex problems, and delivering reliable software.</p>
            <p className="mt-4 max-w-[56ch] text-lg text-soft">With 3+ years of experience in enterprise application development, I specialize in Java, Spring Boot, microservices, and distributed systems.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-main" href="#projects">View My Work</a>
              <Resume />
              <a className="btn" href="#contact">Let's Connect</a>
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-soft">
              <span className="inline-flex items-center gap-2"><MapPin size={18} aria-hidden="true" />Mangaluru, Karnataka, India</span>
              <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full bg-accent" />Open to Opportunities</span>
            </p>
          </div>
          <TenantMap />
        </section>

        <Section id="about" title="About Me" panel>
          <div className="grid gap-10 md:grid-cols-[260px_1fr] md:gap-16">
            <img src="./ramakrishna.jpg" width="460" height="460" alt="Ramakrishna Shetty" className="w-52 rounded-2xl md:w-full" />
            <div className="max-w-[65ch] space-y-5 text-lg text-soft">
              <p className="text-xl text-ink">I'm a software engineer passionate about building scalable, high-performance applications and solving real-world business problems through technology.</p>
              <p>Currently, I work at Sclera VDMS Private Limited, where I lead a team of developers and own the development of the Inspection module.</p>
              <p>My responsibilities include system design, backend development, performance optimization, client communication, sprint planning, and end-to-end feature delivery.</p>
              <p>I enjoy designing clean architectures, optimizing database performance, exploring distributed systems, and continuously improving my engineering skills.</p>
              <p>Beyond coding, I enjoy trekking, playing cricket, and exploring new technologies.</p>
            </div>
          </div>
          <h3 className="sr-only">Career Highlights</h3>
          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-rule pt-10 lg:grid-cols-4">
            {highlights.map(({ label, ...h }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-soft">{label}</dt>
                <dd className="whitespace-nowrap text-[32px] font-bold leading-none tracking-tight text-accent-ink sm:text-5xl"><Counter {...h} /></dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid gap-x-16 md:grid-cols-2">
            {skills.map(([group, items]) => (
              <div key={group} className="border-t border-rule py-6">
                <h3 className="text-lg font-bold">{group}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2.5 text-soft">
                  {items.map(i => <li key={i} className="inline-flex items-center gap-2"><TechIcon name={i} group={group} />{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-panel p-6 sm:p-8">
            <h3 className="text-xl font-bold">Currently Exploring</h3>
            <Dots items={exploring} className="mt-4 grid gap-x-8 text-soft sm:grid-cols-2 lg:grid-cols-3" />
          </div>
        </Section>

        <Section id="experience" title="Professional Experience" panel>
          <ol className="ml-2 border-l-2 border-accent">
            {jobs.map(j => (
              <li key={j.company} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
                <span aria-hidden="true" className="absolute -left-[11px] top-1.5 size-5 rounded-full border-4 border-accent bg-panel" />
                <Rise>
                  <p className="font-mono text-sm text-soft">{j.when}</p>
                  <h3 className="mt-1 text-2xl font-bold">{j.role}</h3>
                  <p className="mt-1 text-lg font-medium text-accent-ink">{j.company}</p>
                  {j.where && <p className="text-soft">{j.where}</p>}
                  {j.about && <p className="mt-4 max-w-[70ch]">{j.about}</p>}
                  <ul className={`dots mt-5 text-soft ${j.points.length > 4 ? 'gap-x-12 lg:columns-2' : ''}`}>
                    {j.points.map(p => <li key={p} className="mb-3 break-inside-avoid">{p}</li>)}
                  </ul>
                  {j.tech && <p className="mt-3 font-mono text-sm leading-relaxed">{j.tech}</p>}
                </Rise>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Featured Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map(p => <Rise key={p.name}><Project p={p} /></Rise>)}
          </div>
          <h3 className="mb-6 mt-16 text-2xl font-bold">Live products</h3>
          <div className="grid gap-10 md:grid-cols-2 md:gap-6">
            {live.map(l => (
              <article key={l.name}>
                <img src={l.img} alt={l.alt} width="1440" height="900" loading="lazy" className="rounded-xl border border-rule" />
                <h4 className="mt-5 text-xl font-bold">{l.name}</h4>
                <p className="mt-2 text-soft">{l.text}</p>
                <p className="mt-3 font-mono text-sm">{l.tech}</p>
                <Out href={l.url}>Visit {l.host}</Out>
              </article>
            ))}
          </div>
        </Section>

        <Section id="case-studies" title="Engineering Case Studies" panel>
          <div className="space-y-16">
            {cases.map(c => (
              <article key={c.name} className="border-t border-rule pt-8">
                <Rise>
                  <h3 className="text-2xl font-bold sm:text-3xl">{c.name}</h3>
                  {c.status && <p className="mt-2 font-medium text-accent-ink">{c.status}</p>}
                  {c.race && <LatencyRace />}
                  <div className="mt-8 grid gap-8 md:grid-cols-3">
                    <div><h4 className="mb-3 text-lg font-bold">Problem</h4><p className="text-soft">{c.problem}</p></div>
                    <div><h4 className="mb-3 text-lg font-bold">My Approach</h4><Dots items={c.approach} className="text-soft" /></div>
                    <div><h4 className="mb-3 text-lg font-bold text-accent-ink">{c.resultsTitle ?? 'Results'}</h4><Dots items={c.results} /></div>
                  </div>
                </Rise>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold">Bachelor of Engineering (B.E.)</h3>
              <p className="mt-2 text-lg font-medium text-accent-ink">Computer Science and Engineering</p>
              <p className="mt-2 text-soft">Canara Engineering College<br />Karnataka, India</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">Personal Interests</h3>
              <Dots items={interests} className="mt-4 text-soft" />
            </div>
          </div>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="border-t border-rule">
          <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2">
            <div>
              <h2 id="contact-title" className="text-3xl font-bold sm:text-[42px] sm:leading-tight">Let's Build Something Together.</h2>
              <p className="mt-6 max-w-[52ch] text-lg text-soft">I'm always interested in exploring challenging engineering problems, meaningful collaborations, and exciting career opportunities.</p>
              <p className="mt-4 max-w-[52ch] text-lg text-soft">Whether you have a job opportunity, a project idea, or simply want to connect, feel free to reach out.</p>
              <ul className="mt-8 space-y-3">
                <li><a className="link text-lg" href={`mailto:${links.email}`}><Mail size={20} aria-hidden="true" />{links.email}</a></li>
                <li className="flex items-center gap-2 text-soft"><MapPin size={20} aria-hidden="true" />Mangaluru, Karnataka, India</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Resume />
                <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" />Connect on LinkedIn</a>
                <a className="btn" href={links.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" />Explore GitHub</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-rule">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 pr-20 text-soft">
          <p>Designed and Developed by Ramakrishna Shetty.</p>
          <p>© 2026 Ramakrishna Shetty. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  )
}
