
import Image from "next/image";
import Link from "next/link";
import HeroImageSlider from "./components/HeroImageSlider";
import Slider from "./components/Slider";

export default function Home() {
  return (
    <div className="space-y-24">
      {/* HERO SLIDER */}
      <Slider />
<section className="max-w-6xl mx-auto px-6 text-center space-y-10">
  <h2 className="text-5xl font-extrabold text-gray-900">
    Luxury Shopping Experience
  </h2>

  <p className="text-gray-600 text-lg max-w-3xl mx-auto">
    Discover premium products crafted for elegance, performance, and modern
    lifestyle.
  </p>

  {/* CHANGING HERO IMAGE */}
  <HeroImageSlider />
</section>

      {/* HERO CONTENT WITH IMAGE */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* TEXT SIDE */}
        <div>
          <h2 className="text-5xl font-extrabold text-gray-900">
            Discover Premium Tech
          </h2>
          <p className="text-gray-600 mt-6 text-lg">
            Luxury electronics designed to upgrade your lifestyle with
            innovation and performance.
          </p>

          <Link
            href="/products"
            className="inline-block mt-8 bg-indigo-600 text-white px-10 py-4 rounded-full text-lg"
          >
            Shop Now
          </Link>
        </div>

        {/* HERO IMAGE SPACE */}
        <div className="relative w-full h-105 rounded-3xl overflow-hidden shadow-xl">
          {/* HERO IMAGE */}
          <Image
            src="/images/hero-product.jpg" // 👉 main hero image
            alt="Premium Product"
            fill
            className="object-cover"
          />

          {/* IMAGE LABEL */}
          <span className="absolute bottom-4 left-4 bg-black/60 text-white px-4 py-2 rounded-lg text-sm">
            Premium Collection
          </span>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Featured Categories
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* CATEGORY CARD */}
          {[
            { name: "Smartphones", img: "/images/smartphones.jpg" },
            { name: "Laptops", img: "/images/laptops.jpg" },
            { name: "Accessories", img: "/images/accessories.jpg" },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition bg-white"
            >
              {/* CATEGORY IMAGE */}
              <div className="relative h-56">
                <Image
                  src={item.img} // 👉 category image
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* CATEGORY LABEL */}
              <div className="p-6 text-center">
                <h4 className="text-xl font-semibold">{item.name}</h4>
                <p className="text-gray-500 mt-2">
                  Explore premium {item.name.toLowerCase()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LUXURY BANNER IMAGE SECTION */}
      <section className="relative h-105">
        {/* BANNER IMAGE */}
        <Image
          src="/images/luxury-banner.jpg" // 👉 luxury wide banner
          alt="Luxury Tech"
          fill
          className="object-cover"
        />

        {/* OVERLAY CONTENT */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h3 className="text-4xl font-bold">
              Where Innovation Meets Luxury
            </h3>
            <p className="mt-5 text-lg text-gray-200">
              Crafted for people who demand excellence.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="text-center py-20 bg-indigo-600 text-white">
        <h3 className="text-4xl font-bold">
          Upgrade Your Tech Lifestyle
        </h3>
        <p className="mt-4 text-lg">
          Premium products. Trusted quality.
        </p>
        <Link
          href="/products"
          className="inline-block mt-8 bg-white text-indigo-600 px-10 py-4 rounded-full font-semibold"
        >
          Start Shopping
        </Link>
      </section>
    </div>
  );
}
