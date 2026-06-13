import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import Confetti from 'react-confetti'

const schema = z.object({
  firstName: z.string().min(1, 'First Name cannot be empty'),
  lastName: z.string().min(1, 'Last Name cannot be empty'),
  email: z.string().min(1, 'Email Address cannot be empty').email('Looks like this is not an email'),
  password: z.string().min(1, 'Password cannot be empty'),
})

function SignupForm() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = () => {
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="page">
      {submitted && <Confetti recycle={false} numberOfPieces={400} />}

      <div className="left">
        <h1>Learn to code by watching others</h1>
        <p>
          See how experienced developers solve problems in real-time. Watching
          scripted tutorials is great, but understanding how developers think is
          invaluable.
        </p>
      </div>

      <div className="right">
        <div className="trial-banner">
          <p><strong>Try it free 7 days</strong> then $20/mo. thereafter</p>
        </div>

        <div className="form-card">
          <div className="form">
            <div className="field">
              <input
                {...register('firstName')}
                placeholder="First Name"
                className={errors.firstName ? 'input error' : 'input'}
              />
              {errors.firstName && (
                <div className="error-row">
                  <span className="error-icon">!</span>
                  <p className="error-msg">{errors.firstName.message}</p>
                </div>
              )}
            </div>

            <div className="field">
              <input
                {...register('lastName')}
                placeholder="Last Name"
                className={errors.lastName ? 'input error' : 'input'}
              />
              {errors.lastName && (
                <div className="error-row">
                  <span className="error-icon">!</span>
                  <p className="error-msg">{errors.lastName.message}</p>
                </div>
              )}
            </div>

            <div className="field">
              <input
                {...register('email')}
                placeholder="Email Address"
                className={errors.email ? 'input error' : 'input'}
              />
              {errors.email && (
                <div className="error-row">
                  <span className="error-icon">!</span>
                  <p className="error-msg">{errors.email.message}</p>
                </div>
              )}
            </div>

            <div className="field">
              <input
                {...register('password')}
                type="password"
                placeholder="Password"
                className={errors.password ? 'input error' : 'input'}
              />
              {errors.password && (
                <div className="error-row">
                  <span className="error-icon">!</span>
                  <p className="error-msg">{errors.password.message}</p>
                </div>
              )}
            </div>

            <button className="btn-submit" onClick={handleSubmit(onSubmit)}>
              CLAIM YOUR FREE TRIAL
            </button>

            <p className="terms">
              By clicking the button, you are agreeing to our{' '}
              <a href="#">Terms and Services</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignupForm