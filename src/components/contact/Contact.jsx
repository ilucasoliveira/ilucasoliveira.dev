import { FileText, Github, Linkedin, Mail } from 'lucide-react'
import Section from '../ui/Section'
import { contacts } from '../../data/profile'
import ContactForm from './ContactForm'
import styles from './Contact.module.css'

const channels = [
  { label: 'E-mail', value: contacts.email, href: 'mailto:' + contacts.email, icon: Mail },
  { label: 'LinkedIn', value: 'in/ilucasoliveira', href: contacts.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', value: 'ilucasoliveira', href: contacts.github, icon: Github, external: true },
  { label: 'Currículo', value: 'PDF', href: contacts.cv, icon: FileText, external: true },
]

export default function Contact() {
  return (
    <Section id="contato" title="Contato"
      intro="Procuro uma vaga júnior ou de estágio em back-end Python ou full stack, remota. Respondo por e-mail ou LinkedIn.">
      <div className={styles.layout}>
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
        <ContactForm />
      </div>
    </Section>
  )
}
