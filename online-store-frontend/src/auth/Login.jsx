import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [showOtp, setShowOtp] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    if (!showOtp) {
      setShowOtp(true)
    }
  }

  return (
    <main className="min-h-screen bg-[#fafaf9] px-4 py-10 text-[#242422] sm:px-6">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md flex-col justify-center">
        <Link
          to="/"
          aria-label="Sunday Store home"
          className="mb-8 self-center text-2xl font-semibold tracking-tight"
        >
          sunday<span className="text-[#aaa69e]">.</span>
        </Link>

        <div className="rounded-2xl border border-[#eeedea] bg-white p-7 shadow-sm sm:p-9">
          <div className="mb-8">
            <p className="mb-2 text-sm text-[#77756f]">Welcome back</p>
            <h1 className="text-3xl font-semibold tracking-tight">Sign in</h1>
            <p className="mt-3 text-sm leading-6 text-[#77756f]">
              {showOtp
                ? 'Enter the one-time password to continue.'
                : 'Enter your mobile number to continue.'}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="mobile" className="mb-2 block text-sm font-medium">
                Mobile number
              </label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Enter your mobile number"
                required
                className="h-12 w-full rounded-lg border border-[#dededb] bg-white px-4 text-sm outline-none transition placeholder:text-[#aaa9a4] focus:border-[#77756f] focus:ring-4 focus:ring-[#77756f]/10"
              />
            </div>

            {showOtp && (
              <div>
                <label htmlFor="otp" className="mb-2 block text-sm font-medium">
                  One-time password (OTP)
                </label>
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP"
                  required
                  autoFocus
                  className="h-12 w-full rounded-lg border border-[#dededb] bg-white px-4 text-sm tracking-[0.2em] outline-none transition placeholder:tracking-normal placeholder:text-[#aaa9a4] focus:border-[#77756f] focus:ring-4 focus:ring-[#77756f]/10"
                />
              </div>
            )}

            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-[#242422] text-sm font-semibold text-white transition hover:bg-[#3b3b38] focus:outline-none focus:ring-4 focus:ring-[#242422]/15"
            >
              {showOtp ? 'Sign in' : 'Continue'}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-[#77756f]">
            New to sunday?{' '}
            <Link to="/register" className="font-semibold text-[#242422] underline-offset-4 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Login
