import Image from "next/image";
import CardsIllustration from "@/public/images/cards-illustration.svg";
import ResponsiveImage from "./responsive-image";

export default function Section02() {
  return (
    <section id="capabilities">
      <div className="relative max-w-7xl mx-auto">
        {/* Bg */}
        <div
          className="absolute inset-0 rounded-tr-[60px] md:rounded-tr-[100px] bg-stone-800 pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="py-12 lg:py-20">
            {/* Section content */}
            <div className="relative max-w-2xl mx-auto lg:max-w-none text-center lg:text-left lg:grid lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:items-center">
              {/* Content */}
              <div>
                {/* Copy */}
                <h2
                  className="h2 text-white mb-4" data-fade
                >
                  Quick billing,
                  <br />
                  every way they pay.
                </h2>
                <p
                  className="text-lg text-slate-300 mb-8" data-fade
                >
                  Open the table, check the bill and take payment. Cash, card and UPI are on the same screen, and the bill is saved to your order history.
                </p>

                <ul
                  className="inline-flex flex-col text-slate-300 space-y-2 mb-8" data-fade
                >
                  <li className="flex items-center">
                    <svg
                      className="shrink-0 mr-3"
                      width="20"
                      height="20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        className="fill-rose-500"
                        cx="10"
                        cy="10"
                        r="10"
                      />
                      <path
                        className="fill-rose-100"
                        d="M15.335 7.933 14.87 7c-4.025 1.167-6.067 3.733-6.067 3.733l-1.867-1.4-.933.934L8.802 14c2.158-4.025 6.533-6.067 6.533-6.067Z"
                      />
                    </svg>
                    <span>Split a bill across cash, card and UPI</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="shrink-0 mr-3"
                      width="20"
                      height="20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        className="fill-rose-500"
                        cx="10"
                        cy="10"
                        r="10"
                      />
                      <path
                        className="fill-rose-100"
                        d="M15.335 7.933 14.87 7c-4.025 1.167-6.067 3.733-6.067 3.733l-1.867-1.4-.933.934L8.802 14c2.158-4.025 6.533-6.067 6.533-6.067Z"
                      />
                    </svg>
                    <span>Discounts and charges on the bill</span>
                  </li>
                </ul>

                {/* Button */}
                <div
                  className="max-w-xs mx-auto sm:max-w-none mb-8"
                >
                  <div>
                    <a
                      className="btn-sm inline-flex items-center text-white bg-rose-600 hover:bg-rose-700 group shadow-sm"
                      href="apply"
                    >
                      Book a demo
                      <span className="tracking-normal text-white-300 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-2">
                        <svg
                          className="fill-current"
                          width={12}
                          height={10}
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M1 6.002h7.586L6.293 8.295a1 1 0 1 0 1.414 1.414l4-4a1 1 0 0 0 0-1.416l-4-4a1 1 0 0 0-1.414 1.416l2.293 2.293H1a1 1 0 1 0 0 2Z" />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Image */}
              <div className="relative mt-10 lg:mt-0">
                <Image
                  className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none -z-10 max-w-none mix-blend-lighten"
                  src={CardsIllustration}
                  alt=""
                  aria-hidden="true"
                />
                <ResponsiveImage
                  name="app/payment"
                  data-fade=""
                  sizes="(min-width: 1152px) 610px, (min-width: 1024px) 52vw, (min-width: 700px) 672px, 92vw"
                  alt="Tacoza payment screen with cash, card and UPI options"
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
