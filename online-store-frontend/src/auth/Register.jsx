import { Link } from 'react-router-dom'

function Register() {
  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <main className="min-h-screen bg-[#fafaf9] px-4 py-8 text-[#242422] sm:px-6">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-center">
        <Link
          to="/"
          aria-label="Sunday Store home"
          className="mb-8 self-center text-2xl font-semibold tracking-tight"
        >
          sunday<span className="text-[#aaa69e]">.</span>
        </Link>

        <div className="rounded-2xl border border-[#eeedea] bg-white p-7 shadow-sm sm:p-9">
          <div className="mb-7">
            <p className="mb-2 text-sm text-[#77756f]">Join sunday</p>
            <h1 className="text-3xl font-semibold tracking-tight">Create account</h1>
            <p className="mt-3 text-sm leading-6 text-[#77756f]">
              Add your details to get started.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="customerName" className="mb-2 block text-sm font-medium">
                Customer name
              </label>
              <input
                id="customerName"
                name="customerName"
                type="text"
                autoComplete="name"
                maxLength={100}
                placeholder="Choose a unique customer name"
                required
                className="h-12 w-full rounded-lg border border-[#dededb] bg-white px-4 text-sm outline-none transition placeholder:text-[#aaa9a4] focus:border-[#77756f] focus:ring-4 focus:ring-[#77756f]/10"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email address <span className="font-normal text-[#77756f]">(optional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="h-12 w-full rounded-lg border border-[#dededb] bg-white px-4 text-sm outline-none transition placeholder:text-[#aaa9a4] focus:border-[#77756f] focus:ring-4 focus:ring-[#77756f]/10"
              />
            </div>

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

            <div>
              <label htmlFor="address" className="mb-2 block text-sm font-medium">
                Address
              </label>
              <textarea
                id="address"
                name="address"
                autoComplete="street-address"
                rows={3}
                placeholder="Enter your address"
                required
                className="w-full resize-y rounded-lg border border-[#dededb] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#aaa9a4] focus:border-[#77756f] focus:ring-4 focus:ring-[#77756f]/10"
              />
            </div>

            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-[#242422] text-sm font-semibold text-white transition hover:bg-[#3b3b38] focus:outline-none focus:ring-4 focus:ring-[#242422]/15"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#77756f]">
            Already have an account?{' '}
            <Link to="/" className="font-semibold text-[#242422] underline-offset-4 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Register