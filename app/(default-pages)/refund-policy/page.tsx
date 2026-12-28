import { CompanyDefinition } from "@/components/company";

export const metadata = {
  title: "Refund - Tacoza",
  description:
    "Empower your business with Tacoza’s all-in-one solution, built to optimize your ordering process and management.",
};

export default function Refund() {
  return (
    <>
      <section className="relative">
        {/* Bg */}
        <div
          className="absolute inset-0 rounded-bl-[100px] mb-16 md:mb-0 bg-gradient-to-tr from-rose-700 to-rose-600 pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="max-w-6xl min-h-[55vh] md:min-h-[30vh] mx-auto px-4 sm:px-6">
          <div className="pt-36 md:pt-40 md:pb-20">
            {/* Hero content */}
            <div className="relative max-w-xl mx-auto md:max-w-none text-center md:text-left">
              {/* Content */}
              <div className="md:w-[600px]">
                {/* Copy */}
                <h1
                  className="h1 text-white mb-6" data-rise
                >
                  Refund Policy
                </h1>
                <p
                  className="text-lg text-white mb-8" data-rise
                >
                  Empower your business with Tacoza’s all-in-one solution,{" "}
                  <br className="hidden md:block" /> built to optimize your
                  ordering process and management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-6xl mx-auto mb-12 md:mt-12 p-4 sm:px-6">
        <CompanyDefinition />
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          1. What This Policy Covers
        </h2>
        <p className="text-slate-500 font-[350]">
          Tacoza provides software to restaurants. This policy covers fees that restaurants pay to Tacoza. It does not cover food or orders bought from a restaurant. For those, please contact the restaurant directly.
        </p>
        <hr className="my-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          2. Subscription Fees
        </h2>
        <p className="text-slate-500 font-[350]">
          Unless otherwise stated in writing, fees already paid are non-refundable. We may offer a refund or credit at our discretion in cases of service disruption or other exceptional circumstances.
        </p>
        <hr className="my-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          3. Failed or Duplicate Payments
        </h2>
        <p className="text-slate-500 font-[350]">
          If you are charged for a payment that failed, or charged twice for the same plan, we will start a refund to your original payment method within 7 business days of confirming the issue.
        </p>
        <hr className="my-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          4. Contact Us
        </h2>
        <p className="text-slate-500 font-[350]">
          For refund questions, email us at{" "}
          <a
            href="mailto:support@tacoza.com"
            className="text-slate-500 underline hover:text-rose-500 font-[350]"
          >
            support@tacoza.com
          </a>
          . We aim to respond within 48 hours.
        </p>
      </div>
    </>
  );
}
