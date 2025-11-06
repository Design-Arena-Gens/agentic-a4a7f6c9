import Head from 'next/head';
import { FormEvent, useState } from 'react';

type AuthState = 'idle' | 'submitting' | 'success' | 'error';

const fakeDelay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const Home = () => {
  const [authState, setAuthState] = useState<AuthState>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!email || !password) {
      setError('Please enter both email and password.');
      setAuthState('error');
      return;
    }

    setAuthState('submitting');
    setError(null);

    try {
      await fakeDelay(750);
      setAuthState('success');
    } catch (submitError) {
      console.error(submitError);
      setError('Login failed. Try again.');
      setAuthState('error');
    }
  };

  return (
    <>
      <Head>
        <title>Sign in | Nebula</title>
        <meta name="description" content="Sign in to access your Nebula workspace" />
      </Head>
      <main className="flex min-h-screen flex-col justify-center bg-midnight-900 py-16">
        <div className="px-4">
          <div className="mx-auto w-full max-w-md rounded-2xl bg-slate-900/70 p-10 shadow-[0_20px_45px_rgba(15,23,42,0.4)] backdrop-blur">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-cyan-500/20 ring-1 ring-cyan-400/40" />
              <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
              <p className="mt-2 text-sm text-slate-300">
                Sign in to continue to your Nebula workspace
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-200" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white shadow-inner outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-200">
                  <label className="font-medium" htmlFor="password">
                    Password
                  </label>
                  <button
                    type="button"
                    className="font-medium text-cyan-400 transition hover:text-cyan-300"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white shadow-inner outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40"
                  autoComplete="current-password"
                  required
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-400 focus:outline-none focus:ring-4 focus:ring-cyan-400/40 disabled:pointer-events-none disabled:opacity-60"
                disabled={authState === 'submitting'}
              >
                {authState === 'submitting' ? 'Signing in…' : 'Sign in'}
              </button>
            </form>

            <div className="mt-6 space-y-4 text-sm text-slate-300">
              {error && <p className="rounded-md border border-rose-500/60 bg-rose-500/10 px-4 py-2 text-rose-200">{error}</p>}
              {authState === 'success' && !error && (
                <p className="rounded-md border border-emerald-500/60 bg-emerald-500/10 px-4 py-2 text-emerald-200">
                  You are signed in. Redirecting…
                </p>
              )}
              <p className="text-center text-slate-400">
                New to Nebula?{' '}
                <a className="font-semibold text-cyan-400 transition hover:text-cyan-300" href="#">
                  Create an account
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
