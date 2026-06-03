'use client'

import { useState } from 'react'
import Footer from '@/components/Footer/Footer'
import styles from './contact.module.css'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

const budgetOptions = [
  { value: '< $1k', label: 'Under $1,000' },
  { value: '$1k-$5k', label: '$1,000 – $5,000' },
  { value: '$5k-$15k', label: '$5,000 – $15,000' },
  { value: '$15k+', label: '$15,000+' }
]

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' })
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', budget: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className={styles.contact} aria-label="Contact">
        <div className={styles.container}>

          {/* Left col */}
          <div className={styles.left}>
            <span className={styles.label}>
              <span className={styles.labelDot}>✦</span>
              Get in touch
            </span>

            <h1 className={styles.headline}>
              Let&apos;s build<br />
              something<br />
              <em className={styles.headlineItalic}>great</em>
            </h1>

            <div className={styles.info}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Email</span>
                <a href="mailto:hello@yourname.dev" className={styles.infoValue}>
                  hello@yourname.dev
                </a>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Response time</span>
                <span className={styles.infoValue}>Within 24 hours</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Availability</span>
                <span className={`${styles.infoValue} ${styles.available}`}>
                  <span className={styles.availDot} />
                  Open for projects
                </span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className={styles.right}>
            {status === 'success' ? (
              <div className={styles.success} role="alert">
                <span className={styles.successIcon}>✓</span>
                <h2 className={styles.successTitle}>Message sent!</h2>
                <p className={styles.successText}>
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <button className={styles.successBtn} onClick={() => setStatus('idle')}>
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-name" className={styles.formLabel}>Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={styles.formInput}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-email" className={styles.formLabel}>Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={styles.formInput}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className={styles.formGroup} style={{ position: 'relative' }}>
                  <label className={styles.formLabel}>Budget range</label>
                  <div 
                    className={`${styles.customSelect} ${isDropdownOpen ? styles.customSelectOpen : ''}`} 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    role="button"
                    tabIndex={0}
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen}
                  >
                    <span className={form.budget ? styles.customSelectValue : styles.customSelectPlaceholder}>
                      {form.budget ? budgetOptions.find(o => o.value === form.budget)?.label : 'Select a range'}
                    </span>
                    <svg className={styles.customSelectIcon} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  
                  {isDropdownOpen && (
                    <>
                      <div className={styles.dropdownOverlay} onClick={() => setIsDropdownOpen(false)} />
                      <div className={styles.dropdownMenu} role="listbox">
                        {budgetOptions.map(option => (
                          <div 
                            key={option.value}
                            role="option"
                            aria-selected={form.budget === option.value}
                            className={`${styles.dropdownOption} ${form.budget === option.value ? styles.dropdownOptionActive : ''}`}
                            onClick={() => {
                              setForm(prev => ({ ...prev, budget: option.value }))
                              setIsDropdownOpen(false)
                            }}
                          >
                            {option.label}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-message" className={styles.formLabel}>Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, goals, and timeline..."
                    className={styles.formTextarea}
                    rows={6}
                    required
                  />
                </div>

                {status === 'error' && (
                  <p className={styles.errorMsg} role="alert">
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}

                <button
                  type="submit"
                  className={styles.submitBtn}
                  id="contact-submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <><span className={styles.spinner} aria-hidden="true" /> Sending...</>
                  ) : (
                    <>
                      Send message
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
