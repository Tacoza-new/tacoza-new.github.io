import Link from "next/link";
import Image from "next/image";
import Illustration from "@/public/images/hero-illustration.svg";
import ResponsiveImage from "./responsive-image";
import { FlipWords } from "./ui/flip-words";

export default function Hero() {
  const words = ["intelligent", "efficient", "strategic"];
  return (
    <section className="relative">
      {/* Bg */}
      <div
        className="absolute inset-0 rounded-bl-[60px] md:rounded-bl-[100px] mb-28 lg:mb-0 bg-gradient-to-tr from-rose-700 to-rose-600 pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pt-28 md:pt-36 lg:pb-20">
          {/* Hero content */}
          <div className="relative max-w-2xl mx-auto lg:max-w-none text-center lg:text-left lg:grid lg:grid-cols-2 xl:grid-cols-[600px_1fr] lg:gap-8 lg:items-start">
            {/* Content */}
            <div>
              {/* Copy */}
              <h1
                className="h1 lg:text-5xl xl:text-6xl xl:whitespace-nowrap text-white mb-6" data-rise
              >
                Restaurant operations{" "}
                <span className="block">
                  <FlipWords words={words} />
                </span>{" "}
                <span className="xl:block">enough to drive growth,</span>{" "}
                <span className="xl:block">not complexity.</span>
              </h1>
              <p
                className="text-lg text-white mb-8" data-rise
              >
                Tacoza is a point of sale for restaurants. Take orders, send them to the kitchen, manage tables and bill customers, all from one screen.
                <br className="hidden md:block" />
              </p>

              {/* Buttons */}
              <div
                className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-12 lg:mb-0" data-rise
              >
                <div>
                  <Link
                    className="btn-sm w-full inline-flex items-center text-slate-100 bg-stone-800 hover:bg-stone-900 group shadow-sm"
                    href="/apply"
                  >
                    Book a demo
                    <span className="tracking-normal text-rose-400 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-2">
                      <svg
                        className="fill-current"
                        width="12"
                        height="10"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M1 6.002h7.586L6.293 8.295a1 1 0 1 0 1.414 1.414l4-4a1 1 0 0 0 0-1.416l-4-4a1 1 0 0 0-1.414 1.416l2.293 2.293H1a1 1 0 1 0 0 2Z" />
                      </svg>
                    </span>
                  </Link>
                </div>
                <div>
                  <Link
                    className="btn-sm w-full inline-flex items-center text-white bg-white/20 hover:bg-white/30 shadow-sm"
                    href="#capabilities"
                    // scroll={true}
                  >
                    See features
                  </Link>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <Image
                className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none -z-10 max-w-none mix-blend-lighten"
                src={Illustration}
                alt=""
                aria-hidden="true"
              />
              <ResponsiveImage
                name="app/order"
                priority
                data-rise=""
                sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, (min-width: 700px) 672px, 92vw"
                alt="Tacoza order screen with the menu on the left and a table's order on the right"
                className="w-full xl:w-[min(640px,calc(50vw-104px))] xl:max-w-none h-auto rounded-xl shadow-2xl ring-1 ring-black/10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
