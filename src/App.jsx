import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSending, setIsSending] = useState(false)
  const [sendError, setSendError] = useState('')

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSending) return

    setIsSubmitted(false)
    setSendError('')

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)
    const newErrors = {}

    if (!data.firstName.trim()) {
      newErrors.firstName = 'This field is required'
    }

    if (!data.lastName.trim()) {
      newErrors.lastName = 'This field is required'
    }

    if (!data.email.trim()) {
      newErrors.email = 'This field is required'
    } else if (!emailRegex.test(data.email.trim())) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!data.queryType) {
      newErrors.queryType = 'Please select a query type'
    }

    if (!data.message.trim()) {
      newErrors.message = 'This field is required'
    }

    if (!data.consent) {
      newErrors.consent =
        'To submit this form, please consent to being contacted'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    // Save the form reference
    const form = e.currentTarget

    // Start loading
    setIsSending(true)

    // Send the email using EmailJS
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        data,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        }
      )

      // Show success message
      setIsSubmitted(true)

      // Reset the form
      form.reset()

    } catch (error) {
      console.error('Email sending failed:', error)

      setSendError(
        'Something went wrong. Please try again.'
      )

    } finally {
      setIsSending(false)
    }
  }

  return (
    <>
      <main className="contact-card">
        <h1>Contact Us</h1>

        <form onSubmit={handleSubmit} noValidate>

          {/* First Name and Last Name */}
          <div className="name-fields">

            <div className="form-group">
              <label htmlFor="first-name">
                First Name <span aria-hidden="true">*</span>
              </label>

              <input
                type="text"
                id="first-name"
                name="firstName"
                autoComplete="given-name"
                className={errors.firstName ? 'input-error' : ''}
                required
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={
                  errors.firstName ? 'first-name-error' : undefined
                }
                onChange={(e) => {
                  if (e.target.value.trim()) {
                    setErrors(prevErrors => ({
                      ...prevErrors,
                      firstName: undefined
                    }))
                  }
                }}
              />

              {errors.firstName && (
                <p
                  id="first-name-error"
                  className="error-message"
                  role="alert"
                >
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="last-name">
                Last Name <span aria-hidden="true">*</span>
              </label>

              <input
                type="text"
                id="last-name"
                name="lastName"
                autoComplete="family-name"
                className={errors.lastName ? 'input-error' : ''}
                required
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={
                  errors.lastName ? 'last-name-error' : undefined
                }
                onChange={(e) => {
                  if (e.target.value.trim()) {
                    setErrors(prevErrors => ({
                      ...prevErrors,
                      lastName: undefined
                    }))
                  }
                }}
              />

              {errors.lastName && (
                <p
                  id="last-name-error"
                  className="error-message"
                  role="alert"
                >
                  {errors.lastName}
                </p>
              )}
            </div>

          </div>

          {/* Email Address */}
          <div className="form-group">
            <label htmlFor="email">
              Email Address <span aria-hidden="true">*</span>
            </label>

            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              className={errors.email ? 'input-error' : ''}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? 'email-error' : undefined
              }
              onChange={(e) => {
                if (emailRegex.test(e.target.value.trim())) {
                  setErrors(prevErrors => ({
                    ...prevErrors,
                    email: undefined
                  }))
                }
              }}
            />

            {errors.email && (
              <p
                id="email-error"
                className="error-message"
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>

          {/* Query Type */}
          <fieldset
            aria-describedby={
              errors.queryType ? 'query-type-error' : undefined
            }
          >
            <legend>
              Query Type <span aria-hidden="true">*</span>
            </legend>

            <div className="query-options">

              <label>
                <input
                  type="radio"
                  name="queryType"
                  value="general-enquiry"
                  required
                  aria-invalid={Boolean(errors.queryType)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setErrors(prevErrors => ({
                        ...prevErrors,
                        queryType: undefined
                      }))
                    }
                  }}
                />

                General Enquiry
              </label>

              <label>
                <input
                  type="radio"
                  name="queryType"
                  value="support-request"
                  required
                  aria-invalid={Boolean(errors.queryType)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setErrors(prevErrors => ({
                        ...prevErrors,
                        queryType: undefined
                      }))
                    }
                  }}
                />

                Support Request
              </label>

            </div>

            {errors.queryType && (
              <p
                id="query-type-error"
                className="error-message"
                role="alert"
              >
                {errors.queryType}
              </p>
            )}
          </fieldset>

          {/* Message */}
          <div className="form-group">
            <label htmlFor="message">
              Message <span aria-hidden="true">*</span>
            </label>

            <textarea
              id="message"
              name="message"
              className={errors.message ? 'input-error' : ''}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'message-error' : undefined
              }
              onChange={(e) => {
                if (e.target.value.trim()) {
                  setErrors(prevErrors => ({
                    ...prevErrors,
                    message: undefined
                  }))
                }
              }}
            />

            {errors.message && (
              <p
                id="message-error"
                className="error-message"
                role="alert"
              >
                {errors.message}
              </p>
            )}
          </div>

          {/* Consent Checkbox */}
          <div className="form-group">
            <label
              className="consent-label"
              htmlFor="consent"
            >
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={
                  errors.consent ? 'consent-error' : undefined
                }
                onChange={(e) => {
                  if (e.target.checked) {
                    setErrors(prevErrors => ({
                      ...prevErrors,
                      consent: undefined
                    }))
                  }
                }}
              />

              I consent to being contacted by the team
              <span aria-hidden="true">*</span>
            </label>

            {errors.consent && (
              <p
                id="consent-error"
                className="error-message"
                role="alert"
              >
                {errors.consent}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            className="submit-btn"
            type="submit"
            disabled={isSending}
          >
            {isSending ? 'Sending...' : 'Submit'}
          </button>

          {/* Email Sending Error */}
          {sendError && (
            <p className="error-message" role="alert">
              {sendError}
            </p>
          )}

        </form>

        {/* Success Message */}
        {isSubmitted && (
          <div
            className="success-message"
            role="status"
            aria-live="polite"
          >
            <h2>Message Sent!</h2>

            <p>
              Thanks for completing the form. We'll be in touch soon!
            </p>
          </div>
        )}
      </main>

      {/* Footer Attribution */}
      <footer className="attribution">
        Challenge by{' '}

        <a href="https://www.frontendmentor.io?ref=challenge">
          Frontend Mentor
        </a>

        . Coded by{' '}

        <a
          href="https://github.com/doomyhub229"
          target="_blank"
          rel="noopener noreferrer"
        >
          Coroi Dumitru
        </a>
        .
      </footer>
    </>
  )
}

export default App