'use client';
import {CartContext} from "@/components/AppContext";
import Bars2 from "@/components/icons/Bars2";
import ShoppingCart from "@/components/icons/ShoppingCart";
import {signOut, useSession} from "next-auth/react";
import Link from "next/link";
import {useContext, useState} from "react";

function AuthLinks({status, userName}) {
  if (status === 'authenticated') {
    return (
      <>
        <Link href={'/profile'} className="whitespace-nowrap hover:text-primary transition-colors">
          Hello, {userName}
        </Link>
        <button
          onClick={() => signOut()}
          className="bg-primary rounded-full text-white px-8 py-2 hover:bg-red-600 transition-colors">
          Logout
        </button>
      </>
    );
  }
  if (status === 'unauthenticated') {
    return (
      <>
        <Link href={'/login'} className="hover:text-primary transition-colors">Login</Link>
        <Link href={'/register'} className="bg-primary rounded-full text-white px-8 py-2 hover:bg-red-600 transition-colors">
          Register
        </Link>
      </>
    );
  }
}

export default function Header() {
  const session = useSession();
  const status = session?.status;
  const userData = session.data?.user;
  let userName = userData?.name || userData?.email;
  const {cartProducts} = useContext(CartContext);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  if (userName && userName.includes(' ')) {
    userName = userName.split(' ')[0];
  }
  return (
    <header>
      <div className="flex items-center md:hidden justify-between">
        <Link className="text-primary font-bold text-2xl tracking-tight" href={'/'}>
          🍕 Bella Crosta
        </Link>
        <div className="flex gap-8 items-center">
          <Link href={'/cart'} className="relative">
            <ShoppingCart />
            {cartProducts?.length > 0 && (
              <span className="absolute -top-2 -right-4 bg-primary text-white text-xs py-1 px-1 rounded-full leading-3">
                {cartProducts.length}
              </span>
            )}
          </Link>
          <button
            className="p-1 border rounded-md"
            onClick={() => setMobileNavOpen(prev => !prev)}>
            <Bars2 />
          </button>
        </div>
      </div>
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="md:hidden p-4 bg-gray-50 rounded-xl mt-2 flex flex-col gap-2 text-center border border-gray-100 shadow-lg">
          <Link href={'/'} className="py-2 hover:text-primary transition-colors">Home</Link>
          <Link href={'/menu'} className="py-2 hover:text-primary transition-colors">Menu</Link>
          <Link href={'/#about'} className="py-2 hover:text-primary transition-colors">About</Link>
          <Link href={'/#contact'} className="py-2 hover:text-primary transition-colors">Contact</Link>
          <AuthLinks status={status} userName={userName} />
        </div>
      )}
      <div className="hidden md:flex items-center justify-between">
        <nav className="flex items-center gap-8 text-gray-500 font-semibold">
          <Link className="text-primary font-bold text-2xl tracking-tight" href={'/'}>
            🍕 Bella Crosta
          </Link>
          <Link href={'/'} className="hover:text-primary transition-colors">Home</Link>
          <Link href={'/menu'} className="hover:text-primary transition-colors">Menu</Link>
          <Link href={'/#about'} className="hover:text-primary transition-colors">About</Link>
          <Link href={'/#contact'} className="hover:text-primary transition-colors">Contact</Link>
        </nav>
        <nav className="flex items-center gap-4 text-gray-500 font-semibold">
          <AuthLinks status={status} userName={userName} />
          <Link href={'/cart'} className="relative">
            <ShoppingCart />
            {cartProducts?.length > 0 && (
              <span className="absolute -top-2 -right-4 bg-primary text-white text-xs py-1 px-1 rounded-full leading-3">
                {cartProducts.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}