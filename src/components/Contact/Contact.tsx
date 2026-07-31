import { useState, useEffect, useRef, type FormEvent } from 'react'
import { fadeUp } from '../../utils/animations'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    if (!ref.current) return
    const tween = fadeUp(ref.current)
    return () => {
      if (tween && 'revert' in tween) tween.revert()
    }
  }, [])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const inputClasses = 'contact-input'

  return (
    <section id="contact" ref={ref} className="section-shell contact-section">
      <div className="mx-auto max-w-6xl px-5 md:px-10 lg:px-12">
        <div className="contact-panel">
          <div className="contact-copy">
            <h2 className="contact-title" data-animate>
              Have a hard problem<br />worth solving?
            </h2>
            <p data-animate>
              Have a project in mind? I'd love to hear about it. Drop me a message
              and I'll get back to you as soon as I can.
            </p>
            <a
              href="mailto:andrew.pochman@gmail.com"
              className="contact-email"
              data-animate
            >
              andrew.pochman@gmail.com
            </a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} data-animate>
            <input
              name="name"
              type="text"
              placeholder="Your name"
              aria-label="Your name"
              required
              className={inputClasses}
            />
            <input
              name="email"
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              required
              className={inputClasses}
            />
            <textarea
              name="message"
              placeholder="Tell me about the project"
              aria-label="Project details"
              required
              rows={5}
              className={`${inputClasses} contact-textarea`}
            />
            {/* Honeypot */}
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              style={{ position: 'absolute', left: '-9999px' }}
            />
            <button
              type="submit"
              className="button-primary contact-submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            {status === 'sent' && (
              <p className="text-green-400 text-sm">Message sent! I'll be in touch.</p>
            )}
            {status === 'error' && (
              <p className="text-[var(--color-cta)] text-sm">Something went wrong. Try emailing me directly.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
