# Frontend Mentor - Contact Form Solution

This is my solution to the [Contact Form challenge on Frontend Mentor](https://www.frontendmentor.io/).

The project is an interactive contact form built with React, CSS, and EmailJS. Users can complete the form, receive validation feedback, and send real email messages directly through the application.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The Challenge

Users are able to:

- Complete the contact form with their personal information.
- Select a query type.
- Write a message.
- Provide consent before submitting the form.
- Receive validation messages for empty required fields.
- Receive an error message when entering an invalid email address.
- See validation errors disappear after correcting their input.
- Send real email messages using EmailJS.
- See a loading state while the message is being sent.
- Avoid repeated submissions while an email is being sent.
- Receive a success message after successful submission.
- Receive an error message if email submission fails.
- Automatically reset the form after successful submission.
- Interact with accessible form elements and validation messages.

### Screenshot

![Contact Form Screenshot](./public/screenshot.jpg)

### Links

- Solution URL: [GitHub Repository](https://github.com/doomyhub229/-29Contact-Form)
- Live Site URL: [Live Demo](https://doomyhub229.github.io/-29Contact-Form/)

## My Process

### Built With

- Semantic HTML5
- CSS3
- JavaScript (ES6+)
- React
- JSX
- React Hooks (useState)
- Vite
- EmailJS
- FormData API
- Regular Expressions (Regex)
- Async/Await
- Conditional Rendering
- Environment Variables
- Accessibility (ARIA attributes)

### What I Learned

This project helped me improve my React skills and understand how to build interactive forms with custom validation, asynchronous operations, and third-party service integration.

**1. Managing component state with React**

I practiced using the `useState` hook to manage form errors, submission status, loading state, and email submission errors.

```jsx
const [isSubmitted, setIsSubmitted] = useState(false)
const [errors, setErrors] = useState({})
const [isSending, setIsSending] = useState(false)
const [sendError, setSendError] = useState('')
```

**2. Collecting form data**

I learned how to use the FormData API and `Object.fromEntries()` to collect form values and convert them into a JavaScript object.

```jsx
const formData = new FormData(e.currentTarget)
const data = Object.fromEntries(formData)
```

This approach allows me to collect form values without creating a separate state variable for every input.

**3. Implementing custom form validation**

I learned how to validate required fields and store validation errors inside an object.

```jsx
const newErrors = {}

if (!data.firstName.trim()) {
  newErrors.firstName = 'This field is required'
}

setErrors(newErrors)

if (Object.keys(newErrors).length > 0) {
  return
}
```

**4. Validating email addresses with Regex**

I practiced using regular expressions to check whether an email address has a valid basic format.

```jsx
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

if (!data.email.trim()) {
  newErrors.email = 'This field is required'
} else if (!emailRegex.test(data.email.trim())) {
  newErrors.email = 'Please enter a valid email address'
}
```

**5. Updating state dynamically**

I learned how to use functional state updates and the spread operator to remove individual validation errors without affecting other errors.

```jsx
setErrors(prevErrors => ({
  ...prevErrors,
  firstName: undefined
}))
```

**6. Integrating third-party services**

I learned how to integrate EmailJS into a React application to send emails without building a dedicated backend server.

```jsx
await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  data,
  {
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  }
)
```

**7. Handling asynchronous operations**

I practiced using `async/await` and `try/catch/finally` to manage successful and unsuccessful email submissions.

```jsx
try {
  // Send the email using EmailJS

  setIsSubmitted(true)
  form.reset()

} catch (error) {
  console.error('Email sending failed:', error)

  setSendError(
    'Something went wrong. Please try again.'
  )

} finally {
  setIsSending(false)
}
```

This helped me understand how to handle asynchronous errors and manage loading states.

**8. Preventing duplicate submissions**

I learned how to disable the submit button while an asynchronous operation is in progress.

```jsx
<button
  className="submit-btn"
  type="submit"
  disabled={isSending}
>
  {isSending ? 'Sending...' : 'Submit'}
</button>
```

**9. Working with environment variables**

I learned how to configure external services using Vite environment variables.

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

This separates service configuration from the application logic. Vite client-side environment variables are publicly accessible and should not contain private secrets.

**10. Improving accessibility**

I practiced using:

- Semantic HTML elements.
- Associated labels and form inputs.
- `aria-invalid` for invalid form fields.
- `aria-describedby` for associated validation messages.
- `aria-hidden` for decorative elements.
- `role="alert"` for error messages.
- `role="status"` for success notifications.
- `aria-live="polite"` for dynamic announcements.
- `fieldset` and `legend` for grouped form controls.
- Disabled buttons during asynchronous operations.

### Continued Development

In future projects, I want to improve my skills in:

- Creating reusable React components.
- Building custom React hooks.
- Managing state in larger React applications.
- Implementing advanced form validation.
- Working with React Hook Form and Zod.
- Integrating REST APIs and external services.
- Improving accessibility and keyboard navigation.
- Writing automated tests with Vitest and React Testing Library.
- Implementing better spam protection.
- Organizing React applications using scalable project structures.
- Learning TypeScript.

### Useful Resources

- [React Documentation](https://react.dev/) - Official documentation for React components, hooks, and state management.
- [MDN Web Docs](https://developer.mozilla.org/) - Helpful documentation for JavaScript, HTML, CSS, and browser APIs.
- [EmailJS Documentation](https://www.emailjs.com/docs/) - Documentation for integrating email services into frontend applications.
- [Vite Documentation](https://vite.dev/) - Useful information about project configuration and environment variables.
- [JavaScript.info](https://javascript.info/) - Detailed explanations of JavaScript concepts.
- [Frontend Mentor](https://www.frontendmentor.io/) - Provided the challenge, design files, and project requirements.

### AI Collaboration

I used ChatGPT as a learning assistant and frontend development mentor throughout this project.

ChatGPT helped me:

- Understand React concepts and hooks.
- Understand form validation techniques.
- Review asynchronous JavaScript operations.
- Understand EmailJS integration.
- Review error handling and loading states.
- Understand environment variables.
- Improve accessibility practices.
- Review and document my React application.

I used AI guidance alongside hands-on coding, testing, and debugging to improve my understanding of React and modern frontend development.

## Author

- Frontend Mentor - [@doomyhub229](https://www.frontendmentor.io/profile/doomyhub229)
- GitHub - [@doomyhub229](https://github.com/doomyhub229)

## Acknowledgments

Thanks to Frontend Mentor for providing this challenge and helping developers improve their frontend development skills through practical projects.