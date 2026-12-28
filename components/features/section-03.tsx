import Image from "next/image";

import Tables from "@/public/images/app/tables.webp";
import Menu from "@/public/images/app/menu.webp";
import Orders from "@/public/images/app/orders.webp";

const screens = [
  {
    title: "Tables",
    text: "See which tables are free, which are occupied and what each one owes. Tap a table to open its order.",
    image: Tables,
    alt: "Tacoza tables screen showing free and occupied tables",
  },
  {
    title: "Menu",
    text: "Add items, variants and add-ons, set dine-in and takeaway prices, and mark items out of stock. Import your full menu from a CSV file.",
    image: Menu,
    alt: "Tacoza menu screen listing items, prices and stock",
  },
  {
    title: "Order history",
    text: "Every paid bill in one list. Search it, print it again, or edit and cancel with a PIN.",
    image: Orders,
    alt: "Tacoza orders screen with a list of paid bills and a receipt",
  },
];

export default function Section03() {
  return (
    <section className="mt-12 md:mt-20" data-aos-id-3>
      <h2
        className="text-center h1 mb-8"
        data-aos="fade-up"
        data-aos-anchor="[data-aos-id-4]"
        data-aos-delay="100"
      >
        Serving features so fresh,
        <br /> even your chef will approve!
      </h2>
      <div className="relative max-w-7xl mx-auto">
        {/* Bg */}
        <div
          className="absolute inset-0 rounded-tl-[100px] mb-24 md:mb-0 bg-gradient-to-b from-slate-100 pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pb-6 pt-12 md:pt-20 flex flex-col space-y-8">
            {screens.map((screen, i) => (
              <div
                key={screen.title}
                className="flex flex-col md:flex-row items-center gap-8 md:gap-12 pb-12"
              >
                <div
                  className={`w-full md:w-1/3 text-center md:text-left ${i % 2 ? "md:order-1" : ""}`}
                >
                  <h3 className="h3 text-slate-800 mb-3">{screen.title}</h3>
                  <p className="text-lg text-slate-500">{screen.text}</p>
                </div>
                <div className="w-full md:w-2/3">
                  <Image
                    src={screen.image}
                    alt={screen.alt}
                    className="w-full h-auto rounded-xl shadow-2xl ring-1 ring-black/10"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
