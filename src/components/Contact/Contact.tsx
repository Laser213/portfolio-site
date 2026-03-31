import { useState, useEffect, useRef, type FormEvent } from 'react'
import { fadeUp } from '../../utils/animations'
import styles from './Contact.module.css'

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

  return (
    <section id="contact" ref={ref} className={`${styles.section} section`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.left}>
            <span className="label" data-animate>Contact</span>
            <h2 className={styles.heading} data-animate>
              Let's build<br />something great.
            </h2>
            <p className={styles.text} data-animate>
              Have a project in mind? I'd love to hear about it. Drop me a message
              and I'll get back to you as soon as I can.
            </p>
            <a
              href="mailto:andrew.pochman@gmail.com"
              className={styles.email}
              data-animate
            >
              andrew.pochman@gmail.com
            </a>
          </div>
          <form className={styles.form} onSubmit={handleSubmit} data-animate>
            <input
              name="name"
              type="text"
              placeholder="Name"
              required
              className={styles.input}
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              className={styles.input}
            />
            <textarea
              name="message"
              placeholder="Message"
              required
              rows={5}
              className={styles.textarea}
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
              className={styles.submit}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'sent' && (
              <p className={styles.success}>Message sent! I'll be in touch.</p>
            )}
            {status === 'error' && (
              <p className={styles.errorMsg}>Something went wrong. Try emailing me directly.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
