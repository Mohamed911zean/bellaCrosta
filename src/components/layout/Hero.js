import Right from "@/components/icons/Right";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero md:mt-4">
      <div className="py-8 md:py-12">
        <h1 className="text-4xl font-bold leading-tight">
          Everything<br />
          is better<br />
          with a&nbsp;
          <span className="text-primary">
            Pizza
          </span>
        </h1>
        <p className="my-6 text-gray-500 text-sm leading-relaxed">
          Pizza is the missing piece that makes every day complete, a simple yet delicious joy in life
        </p>
        <div className="flex gap-4 text-sm">
          <Link
            href="/menu"
            className="flex justify-center bg-primary uppercase items-center gap-2 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition-colors shadow-lg shadow-primary/30"
          >
            Order now
            <Right />
          </Link>
          <Link
            href="/#about"
            className="flex items-center border-0 gap-2 py-2 text-gray-600 font-semibold hover:text-primary transition-colors"
          >
            Learn more
            <Right />
          </Link>
        </div>
      </div>
      <div className="relative hidden md:block">
        <Image
          src={'/pizza.png'}
          fill
          style={{objectFit: 'contain'}}
          alt={'pizza'}
          priority
        />
      </div>
    </section>
  );
}