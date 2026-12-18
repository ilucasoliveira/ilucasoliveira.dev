import { ArrowUpRight, CodeXml, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { contacts, profile, proofs, quickFacts } from '../../data/profile'
import { asset } from '../../i18n'
import { ui } from '../../i18n/ui'
import styles from './About.module.css'

function Portrait() {
  return (
    <div className={styles.art}>
      <div className={styles.frame}>
        <img src={asset(profile.photo)} width="600" height="800" alt={ui.photoOf + profile.name} />
        <div className={styles.location}><MapPin size={16} aria-hidden="true" /> {profile.location}</div>
      </div>
      <svg className={styles.rays} viewBox="0 0 92 95" aria-hidden="true">
        <path d="M13 43 Q17 22 20 6 M38 56 Q55 33 72 21 M51 79 Q68 73 86 74" />
      </svg>
      <div className={styles.stamp} aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs><path id="circle" d="M60,60 m-43,0a43,43 0 1,1 86,0a43,43 0 1,1 -86,0" /></defs>
          <text><textPath href="#circle" textLength="269">PYTHON ✳ APIs ✳ BACK-END ✳ </textPath></text>
        </svg>
        <CodeXml size={46} strokeWidth={2.2} />
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="sobre" aria-labelledby="nome" className={styles.about}>
      <div className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.status}>{profile.availability}</p>
          <h1 id="nome">Lucas de<br />Oliveira<span>.</span></h1>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.bio}>{profile.summary}</p>
          <div className={styles.actions}>
            <a className={styles.cta} href="#projetos">{ui.seeProjects}</a>
            <a className={styles.secondary} href={contacts.cv} target="_blank" rel="noreferrer">
              <FileText aria-hidden="true" /> {ui.cvPdf}
            </a>
          </div>

          {/* Provas clicáveis: dá para conferir o trabalho sem rolar a página. */}
          <ul className={styles.proofs} aria-label={ui.proofs}>
            {proofs.map(({ label, text, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">
                  <small>{label} <ArrowUpRight aria-hidden="true" /></small>
                  {text}
                </a>
              </li>
            ))}
          </ul>

          <ul className={styles.social} aria-label={ui.contact}>
            <li><a href={'mailto:' + contacts.email}><Mail aria-hidden="true" /> {contacts.email}</a></li>
            <li><a href={contacts.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a></li>
            <li><a href={contacts.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub</a></li>
          </ul>
        </div>
        <Portrait />
      </div>

      <dl className={styles.facts}>
        {quickFacts.map(({ label, value }) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </section>
  )
}
