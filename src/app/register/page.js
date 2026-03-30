"use client";
import {signIn} from "next-auth/react";
import {useState} from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [creatingUser, setCreatingUser] = useState(false);
  const [userCreated, setUserCreated] = useState(false);
  const [error, setError] = useState(false);

  async function handleFormSubmit(ev) {
    ev.preventDefault();
    setCreatingUser(true);
    setError(false);
    setUserCreated(false);
    const response = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify({email, password}),
      headers: {'Content-Type': 'application/json'},
    });
    if (response.ok) {
      setUserCreated(true);
      // Auto-login after registration and redirect to profile
      await signIn('credentials', {email, password, callbackUrl: '/profile'});
    } else {
      setError(true);
    }
    setCreatingUser(false);
  }

  return (
    <section className="mt-8">
      <h1 className="text-center text-primary text-4xl mb-4 font-bold">
        Register
      </h1>
      <p className="text-center text-gray-500 mb-6 text-sm">
        Create your account to start ordering
      </p>
      {userCreated && (
        <div className="my-4 text-center bg-green-50 border border-green-200 rounded-xl p-4 max-w-xs mx-auto">
          <p className="text-green-700">Account created successfully! 🎉</p>
          <Link className="underline text-primary font-semibold" href={'/login'}>
            Login now &raquo;
          </Link>
        </div>
      )}
      {error && (
        <div className="my-4 text-center bg-red-50 border border-red-200 rounded-xl p-4 max-w-xs mx-auto">
          <p className="text-red-700">An error occurred. Please try again.</p>
        </div>
      )}
      <form className="block max-w-xs mx-auto" onSubmit={handleFormSubmit}>
        <input type="email" placeholder="Email address" value={email}
               disabled={creatingUser}
               onChange={ev => setEmail(ev.target.value)} />
        <input type="password" placeholder="Password (min 5 characters)" value={password}
               disabled={creatingUser}
               onChange={ev => setPassword(ev.target.value)}/>
        <button type="submit" disabled={creatingUser}>
          {creatingUser ? 'Creating account...' : 'Register'}
        </button>
        <div className="text-center my-4 text-gray-500 border-t pt-4">
          Already have an account?{' '}
          <Link className="underline text-primary font-semibold" href={'/login'}>Login here &raquo;</Link>
        </div>
      </form>
    </section>
  );
}