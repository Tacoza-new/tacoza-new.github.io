import Link from "next/link";

export default function ContactSupport() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="h2 text-slate-800 mb-4">Talk to our team</h2>
        <p className="text-lg text-slate-500 mb-8">
          Tell us about your restaurant and we will show you how Tacoza works
          for it.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <Link
            className="btn-sm inline-flex items-center text-rose-50 bg-rose-500 hover:bg-rose-600 shadow-sm"
            href="/apply"
          >
            Book a demo
          </Link>
          <a
            className="btn-sm inline-flex items-center text-white bg-stone-800 hover:bg-stone-900 shadow-sm"
            href="tel:+919220642750"
          >
            Call +91-9220642750
          </a>
        </div>
        <p className="text-slate-500">
          Or email{" "}
          <a className="underline hover:text-rose-500" href="mailto:support@tacoza.com">
            support@tacoza.com
          </a>
        </p>
        <p className="text-sm text-slate-500 mt-6">
          Need inventory, a waiter app or Swiggy/Zomato integration? Talk to us.
        </p>
      </div>
    </section>
  );
}
