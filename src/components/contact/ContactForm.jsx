import { useState } from 'react'
import { Send } from 'lucide-react'
import { contacts } from '../../data/profile'
import { lang } from '../../i18n'
import styles from './Contact.module.css'

const empty = { name: '', email: '', message: '' }

// Textos do formulário nas duas línguas.
const text = {
  pt: {
    name: 'Nome', email: 'Seu e-mail', message: 'Mensagem', send: 'Enviar mensagem',
    nameError: 'Escreva seu nome.',
    emailError: 'Escreva um e-mail válido, como nome@empresa.com.',
    messageError: 'Escreva uma mensagem com pelo menos 10 caracteres.',
    subject: 'Contato pelo portfólio: ',
    sent: 'Abri seu aplicativo de e-mail com a mensagem pronta. É só confirmar o envio por lá.',
    hint: 'Ao enviar, seu aplicativo de e-mail abre com a mensagem pronta.',
  },
  en: {
    name: 'Name', email: 'Your email', message: 'Message', send: 'Send message',
    nameError: 'Please write your name.',
    emailError: 'Please write a valid email, like name@company.com.',
    messageError: 'Please write a message with at least 10 characters.',
    subject: 'Portfolio contact: ',
    sent: 'Your email app opened with the message ready. Just confirm sending it there.',
    hint: 'When you send, your email app opens with the message ready.',
  },
}[lang]

// Regras de validação. Cada função devolve a mensagem de erro ou ''.
const rules = {
  name: value => (value.trim().length < 2 ? text.nameError : ''),
  email: value => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : text.emailError),
  message: value => (value.trim().length < 10 ? text.messageError : ''),
}

function validate(values) {
  return Object.fromEntries(Object.entries(rules).map(([field, rule]) => [field, rule(values[field])]))
}

// Formulário de contato sem servidor: ao enviar, abre o aplicativo de e-mail
// da pessoa com assunto e mensagem já preenchidos (link mailto).
export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    // Depois de um erro, revalida o campo enquanto a pessoa corrige.
    if (errors[name]) setErrors(current => ({ ...current, [name]: rules[name](value) }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstError = Object.keys(found).find(field => found[field])
    if (firstError) {
      event.currentTarget.elements[firstError].focus()
      return
    }
    const subject = text.subject + values.name.trim()
    const body = values.message.trim() + '\n\n' + values.name.trim() + '\n' + values.email.trim()
    window.location.href = 'mailto:' + contacts.email
      + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    setSent(true)
    setValues(empty)
  }

  // Monta um campo com rótulo, erro e atributos de acessibilidade, sem repetir
  // esse trecho três vezes. É chamado como função (não como <Componente />)
  // para o campo não ser recriado a cada tecla e não perder o foco.
  function renderField({ name, label, type = 'text', multiline = false, autoComplete }) {
    const Tag = multiline ? 'textarea' : 'input'
    const errorId = name + '-erro'
    return (
      <div className={styles.field}>
        <label htmlFor={name}>{label}</label>
        <Tag id={name} name={name} type={multiline ? undefined : type} rows={multiline ? 5 : undefined}
          value={values[name]} onChange={handleChange} autoComplete={autoComplete}
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? errorId : undefined} />
        {errors[name] && <p id={errorId} className={styles.error}>{errors[name]}</p>}
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {renderField({ name: 'name', label: text.name, autoComplete: 'name' })}
      {renderField({ name: 'email', label: text.email, type: 'email', autoComplete: 'email' })}
      {renderField({ name: 'message', label: text.message, multiline: true })}
      <button type="submit" className={styles.submit}><Send aria-hidden="true" /> {text.send}</button>
      <p className={styles.hint} role="status">
        {sent ? text.sent : text.hint}
      </p>
    </form>
  )
}
