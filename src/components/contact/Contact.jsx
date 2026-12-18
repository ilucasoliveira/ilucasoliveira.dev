import { useState } from 'react'
import { Copy, FileText, Github, Linkedin, Mail } from 'lucide-react'
import Section from '../ui/Section'
import { contacts } from '../../data/profile'
import { sections } from '../../data/sections'
import { lang } from '../../i18n'
import { ui } from '../../i18n/ui'
import ContactForm from './ContactForm'
import styles from './Contact.module.css'

const title = sections.find(section => section.id === 'contato').label
const intro = lang === 'en'
  ? 'I am looking for a remote junior back-end role with Python. I reply by email or LinkedIn.'
  : 'Procuro uma vaga júnior remota de back-end com Python. Também considero estágio. Respondo por e-mail ou LinkedIn.'

const channels = [
  { label: 'E-mail', value: contacts.email, href: 'mailto:' + contacts.email, icon: Mail },
  { label: 'LinkedIn', value: 'in/ilucasoliveira', href: contacts.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', value: 'ilucasoliveira', href: contacts.github, icon: Github, external: true },
  { label: ui.cv, value: 'PDF', href: contacts.cv, icon: FileText, external: true },
]

// Nem todo mundo tem um app de e-mail configurado: o botão copia o endereço.
function CopyEmail() {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(contacts.email)
      setStatus(ui.copied)
    } catch {
      setStatus(ui.copyFailed)
    }
  }
  return (
    <div className={styles.copy}>
      <button type="button" onClick={copy}><Copy aria-hidden="true" /> {ui.copyEmail}</button>
      <p role="status">{status}</p>
    </div>
  )
}

export default function Contact() {
  return (
    <Section id="contato" title={title} intro={intro}>
      <div className={styles.layout}>
        <div>
          <ul className={styles.channels}>
            {channels.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
                  <Icon aria-hidden="true" />
                  <span><small>{label}</small>{value}</span>
                </a>
              </li>
            ))}
          </ul>
          <CopyEmail />
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}
