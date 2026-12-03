import Link from "next/link";
import imgUrl from "../assets/hero-img.jpg";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="flex justify-center bg-[#ECFDF5] py-16">
      <div className="container flex flex-col">
        <h1 className="font-inter font-bold text-[48px] leading-14 mb-2">
          Find a home that fits your life
        </h1>

        <p className="font-inter leading-6 text-[#475569] mb-6">
          Hand-picked residential projects across Egypt, with flexible payment
          plans.
        </p>

        <div className="flex items-center gap-4 mb-6">
          <Link
            className="bg-[#047857] py-3 text-white px-6 rounded-lg"
            href="/projects"
          >
            View Projects
          </Link>
          <Link
            className="bg-white text-[#0F172A] py-3 px-6 rounded-lg border border-[#E2E8F0]"
            href="./contact"
          >
            Contact Us
          </Link>
        </div>

        <Image
          alt="hero-image"
          src={imgUrl}
          width={1000}
          height={420}
          className="w-full h-105 rounded-xl"
        />
      </div>
    </section>
  );
}
