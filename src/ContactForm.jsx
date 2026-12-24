import { useState } from 'react'
import { Send } from 'lucide-react'
import { links } from './data.js'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT

export default function ContactForm() {
  const [state, setState] = useState('idle')

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (!endpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.name}`)
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
      setState('draft')
      return
    }
    setState('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  const note = {
    idle: endpoint ? '' : 'This opens your email app with the message filled in.',
    sending: 'Sending…',
    draft: `Your email app should now be open. If it isn't, write to ${links.email}.`,
    sent: "Message sent. I'll reply by email.",
    failed: `The message didn't send. Please write to ${links.email} instead.`,
  }[state]

  return (
    <form onSubmit={submit} className="rounded-2xl bg-panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor="name" className="font-semibold">Name<input id="name" name="name" autoComplete="name" required className="field font-normal" /></label>
        <label htmlFor="email" className="font-semibold">Email<input id="email" name="email" type="email" autoComplete="email" required className="field font-normal" /></label>
      </div>
      <label htmlFor="message" className="mt-5 block font-semibold">Message<textarea id="message" name="message" rows="5" required className="field font-normal" /></label>
      <button className="btn btn-main mt-5 w-full sm:w-auto" disabled={state === 'sending'}><Send size={18} aria-hidden="true" />Send Message</button>
      <p role="status" className="mt-3 text-soft">{note}</p>
    </form>
  )
}
