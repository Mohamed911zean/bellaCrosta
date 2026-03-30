'use client';
import {signIn} from "next-auth/react";
import {useState} from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginInProgress, setLoginInProgress] = useState(false);

  async function handleFormSubmit(ev) {
    ev.preventDefault();
    setLoginInProgress(true);

    await signIn('credentials', {email, password, callbackUrl: '/profile'});

    setLoginInProgress(false);
  }
  return (
    <section className="mt-8">
      <h1 className="text-center text-primary text-4xl mb-4 font-bold">
        Login
      </h1>
      <p className="text-center text-gray-500 mb-6 text-sm">
        Welcome back! Sign in to your account
      </p>
      <form className="max-w-xs mx-auto" onSubmit={handleFormSubmit}>
        <input type="email" name="email" placeholder="Email address" value={email}
               disabled={loginInProgress}
               onChange={ev => setEmail(ev.target.value)} />
        <input type="password" name="password" placeholder="Password" value={password}
               disabled={loginInProgress}
               onChange={ev => setPassword(ev.target.value)}/>
        <button disabled={loginInProgress} type="submit">
          {loginInProgress ? 'Signing in...' : 'Login'}
        </button>
        <div className="text-center my-4 text-gray-500 border-t pt-4">
          Don&apos;t have an account?{' '}
          <Link className="underline text-primary font-semibold" href={'/register'}>
            Register here &raquo;
          </Link>
        </div>
      </form>
    </section>
  );
}