import Hero from "@/components/layout/Hero";
import HomeMenu from "@/components/layout/HomeMenu";
import SectionHeaders from "@/components/layout/SectionHeaders";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeMenu />
      <section className="text-center my-16" id="about">
        <SectionHeaders
          subHeader={'Our story'}
          mainHeader={'About us'}
        />
        <div className="text-gray-500 max-w-md mx-auto mt-4 flex flex-col gap-4 leading-relaxed">
          <p>
            At Bella Crosta, we believe every pizza tells a story. Our dough is crafted fresh daily with premium ingredients, and our sauces are made from scratch using family recipes passed down through generations.
          </p>
          <p>
            From our wood-fired ovens to your table, every bite is a celebration of flavor. We source the finest mozzarella, the freshest vegetables, and the most aromatic herbs to create pizzas that are truly unforgettable.
          </p>
          <p>
            Whether you&apos;re dining in or ordering delivery, we promise an experience that keeps you coming back for more.
          </p>
        </div>
      </section>
      <section className="text-center my-8" id="contact">
        <SectionHeaders
          subHeader={'Don\'t hesitate'}
          mainHeader={'Contact us'}
        />
        <div className="mt-8">
          <a className="text-4xl underline text-gray-500 hover:text-primary transition-colors" href="tel:+201000000000">
            +20 100 000 0000
          </a>
        </div>
      </section>
    </>
  )
}
