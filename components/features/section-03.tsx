import ResponsiveImage from "@/components/responsive-image";


const screens = [
  {
    title: "Tables",
    text: "See which tables are free, which are occupied and what each one owes. Tap a table to open its order.",
    image: "app/tables",
    alt: "Tacoza tables screen showing free and occupied tables",
  },
  {
    title: "Menu",
    text: "Add items, variants and add-ons, set dine-in and takeaway prices, and mark items out of stock. Import your full menu from a CSV file.",
    image: "app/menu",
    alt: "Tacoza menu screen listing items, prices and stock",
  },
  {
    title: "Order history",
    text: "Every paid bill in one list. Search it, print it again, or edit and cancel with a PIN.",
    image: "app/orders",
    alt: "Tacoza orders screen with a list of paid bills and a receipt",
  },
];

export default function Section03() {
  return (
    <section className="mt-12 md:mt-20">
      <h2
        className="text-center h2 px-4 mb-8" data-fade
      >
        Serving features so fresh,
        <br className="hidden sm:block" /> even your chef will approve!
      </h2>
      <div className="relative max-w-7xl mx-auto">
        {/* Bg */}
        <div
          className="absolute inset-0 rounded-tl-[60px] md:rounded-tl-[100px] bg-gradient-to-b from-slate-100 pointer-events-none -z-10"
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
                <div className="w-full md:w-2/3" data-fade>
                  <ResponsiveImage
                    name={screen.image}
                    sizes="(min-width: 1152px) 700px, (min-width: 768px) 62vw, 92vw"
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
