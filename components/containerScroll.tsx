import ResponsiveImage from "./responsive-image";

export function HeroScrollDemo() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-28">
      <h2 className="text-center font-semibold text-black mb-8 md:mb-12">
        <span className="block text-2xl sm:text-4xl">Easy. Faster. Beautiful.</span>
        <span className="block text-4xl sm:text-6xl lg:text-[6rem] font-bold leading-none mt-1">
          Point of Sale
        </span>
      </h2>
      <div className="tablet-tilt">
        <div className="border-2 md:border-4 border-[#6C6C6C] p-1.5 sm:p-3 md:p-6 bg-[#222222] rounded-2xl md:rounded-[30px] shadow-2xl">
          <ResponsiveImage
            name="app/order"
            alt="Tacoza point of sale order screen"
            sizes="(min-width: 1024px) 940px, 92vw"
            className="block w-full h-auto rounded-lg md:rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
