import { useState } from 'react'
import { Send } from 'lucide-react'
import { contacts } from '../../data/profile'
import styles from './Contact.module.css'

const empty = { name: '', email: '', message: '' }

// Regras de validação. Cada função devolve a mensagem de erro ou ''.
const rules = {
  name: value => (value.trim().length < 2 ? 'Escreva seu nome.' : ''),
  email: value => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Escreva um e-mail válido, como nome@empresa.com.'),
  message: value => (value.trim().length < 10 ? 'Escreva uma mensagem com pelo menos 10 caracteres.' : ''),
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
    const subject = 'Contato pelo portfólio: ' + values.name.trim()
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
      {renderField({ name: 'name', label: 'Nome', autoComplete: 'name' })}
      {renderField({ name: 'email', label: 'Seu e-mail', type: 'email', autoComplete: 'email' })}
      {renderField({ name: 'message', label: 'Mensagem', multiline: true })}
      <button type="submit" className={styles.submit}><Send aria-hidden="true" /> Enviar mensagem</button>
      <p className={styles.hint} role="status">
        {sent
          ? 'Abri seu aplicativo de e-mail com a mensagem pronta. É só confirmar o envio por lá.'
          : 'Ao enviar, seu aplicativo de e-mail abre com a mensagem pronta.'}
      </p>
    </form>
  )
}
