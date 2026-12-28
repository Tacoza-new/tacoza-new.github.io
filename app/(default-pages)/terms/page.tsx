import { CompanyDefinition } from "@/components/company";
import Link from "next/link";

export const metadata = {
  title: "Terms and Conditions - Tacoza",
  description:
    "Empower your business with Tacoza’s all-in-one solution, built to optimize your ordering process and management.",
};

export default function TnC() {
  return (
    <>
      <section className="relative">
        {/* Bg */}
        <div
          className="absolute inset-0 rounded-bl-[100px] mb-16 md:mb-0 bg-gradient-to-tr from-rose-600 to-rose-500 pointer-events-none -z-10"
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
                  className="h1 text-white mb-6"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  Terms and Conditions
                </h1>
                <p
                  className="text-lg text-rose-200 mb-8"
                  data-aos="fade-up"
                  data-aos-delay="200"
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
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Welcome to Tacoza</h1> <p className="text-slate-500 font-[350]">Thank you for choosing Tacoza! By using our website and services, you agree to comply with the following terms and conditions. Please read these terms carefully before using our services. These terms govern your access to Tacoza's platform, and using our services means you accept them. If you do not agree with any part of these terms, you should not use our platform.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">1. Definitions</h1> <h3 className="text-xl font-semibold text-slate-700">1.1 Platform</h3> <p className="text-slate-500 font-[350]">"Platform" refers to Tacoza’s website, web application, or any service offered through tacoza.com, including but not limited to ordering systems, dashboards, and POS tools.</p> <h3 className="text-xl font-semibold text-slate-700">1.2 Services</h3> <p className="text-slate-500 font-[350]">"Services" refers to all digital services, tools, products, and features offered by Tacoza, including point of sale, billing, menu and table management, and related tools for restaurants and food businesses.</p> <h3 className="text-xl font-semibold text-slate-700">1.3 User</h3> <p className="text-slate-500 font-[350]">"User" refers to anyone who accesses or uses the Tacoza platform, whether as a restaurant owner, customer, or visitor.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">2. Acceptance of Terms</h1> <p className="text-slate-500 font-[350]">By registering for or using Tacoza’s platform, you acknowledge that you have read, understood, and agreed to these terms and conditions. These terms may be updated at any time, and it is your responsibility to check this page periodically for any changes. Continued use of the platform following updates signifies acceptance of the new terms.</p> <h3 className="text-xl font-semibold text-slate-700">2.1 Eligibility</h3> <p className="text-slate-500 font-[350]">To use our services, you must be at least 18 years old and capable of entering into a legally binding agreement. By using the platform, you represent and warrant that you meet these requirements.</p> <h3 className="text-xl font-semibold text-slate-700">2.2 Changes to the Terms</h3> <p className="text-slate-500 font-[350]">Tacoza reserves the right to modify these terms at any time without prior notice. We will provide notice of material changes through the platform or by other means. It is your responsibility to review these terms regularly. Your continued use of the platform after any updates constitutes your agreement to the updated terms.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">3. Use of the Platform</h1> <p className="text-slate-500 font-[350]">You agree to use the platform only for lawful purposes. You must not use the platform in any way that could damage, disable, overburden, or impair the platform or interfere with any other user's access and use of the platform.</p> <h3 className="text-xl font-semibold text-slate-700">3.1 Prohibited Uses</h3> <p className="text-slate-500 font-[350]">You agree not to:</p> <ul className="text-slate-500 font-[350] list-disc ml-6"> <li>Engage in any activity that violates any applicable law or regulation.</li> <li>Use the platform for any unauthorized or fraudulent purposes.</li> <li>Attempt to interfere with or disrupt the integrity or performance of the platform.</li> <li>Copy, modify, or distribute any part of the platform without our express written consent.</li> </ul> <h3 className="text-xl font-semibold text-slate-700">3.2 Account Registration</h3> <p className="text-slate-500 font-[350]">To access certain features of the platform, you may need to create an account. You agree to provide accurate, current, and complete information during registration and to keep your account information up-to-date. You are responsible for safeguarding your account credentials and are solely responsible for any activity on your account.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">4. Payments and Fees</h1> <p className="text-slate-500 font-[350]">If you sign up for any paid services or subscriptions offered through Tacoza, you agree to pay all applicable fees and charges in accordance with the selected plan. Tacoza reserves the right to modify pricing at any time, but any changes will be communicated to you before billing.</p> <h3 className="text-xl font-semibold text-slate-700">4.1 Payment Terms</h3> <p className="text-slate-500 font-[350]">Payments must be made in accordance with the specific terms outlined for each plan or service. Failure to pay fees when due may result in suspension or termination of your access to the platform.</p> <h3 className="text-xl font-semibold text-slate-700">4.2 Refunds</h3> <p className="text-slate-500 font-[350]">Unless otherwise stated in writing, all fees and charges are non-refundable. However, we may offer refunds or credits at our sole discretion in cases of service disruptions or other extenuating circumstances.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">5. Intellectual Property</h1> <p className="text-slate-500 font-[350]">All intellectual property rights in the platform and its content, including but not limited to text, graphics, logos, and software, are owned by or licensed to Tacoza. You agree not to copy, modify, reproduce, or distribute any content without prior written consent from us.</p> <h3 className="text-xl font-semibold text-slate-700">5.1 License</h3> <p className="text-slate-500 font-[350]">Tacoza grants you a limited, non-exclusive, non-transferable license to access and use the platform in accordance with these terms. You may not use the platform for any commercial purpose without our express permission.</p> <h3 className="text-xl font-semibold text-slate-700">5.2 Trademarks</h3> <p className="text-slate-500 font-[350]">All trademarks, service marks, and logos used on the platform are the property of Tacoza or their respective owners. You are not granted any right or license to use any trademarks without our prior written consent.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">6. Limitation of Liability</h1> <p className="text-slate-500 font-[350]">Tacoza is not responsible for any damages or losses that result from your use or inability to use the platform. This includes any direct, indirect, incidental, consequential, or punitive damages, even if we have been advised of the possibility of such damages.</p> <h3 className="text-xl font-semibold text-slate-700">6.1 Disclaimer of Warranties</h3> <p className="text-slate-500 font-[350]">The platform is provided on an "as-is" and "as-available" basis, without any warranties of any kind, either express or implied. Tacoza does not warrant that the platform will be uninterrupted, error-free, or free from harmful components.</p> <h3 className="text-xl font-semibold text-slate-700">6.2 Indemnification</h3> <p className="text-slate-500 font-[350]">You agree to indemnify and hold Tacoza harmless from any claims, liabilities, damages, losses, or expenses, including legal fees, arising out of your use of the platform or your violation of these terms.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">7. Termination</h1> <p className="text-slate-500 font-[350]">Tacoza reserves the right to suspend or terminate your access to the platform at any time, for any reason, without prior notice. Upon termination, you must cease all use of the platform and delete any content obtained from the platform.</p> <h3 className="text-xl font-semibold text-slate-700">7.1 Survival</h3> <p className="text-slate-500 font-[350]">The terms related to intellectual property, payment obligations, limitation of liability, and any other provisions that by their nature should survive termination, will remain in effect even after your access to the platform is terminated.</p> <hr className="my-4" /> <h1 className="text-2xl font-bold text-slate-800 mb-4">8. Governing Law and Dispute Resolution</h1> <p className="text-slate-500 font-[350]">These terms are governed by the laws of India. Any disputes arising from or relating to these terms will be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra, India.</p> <h3 className="text-xl font-semibold text-slate-700">8.1 Arbitration</h3> <p className="text-slate-500 font-[350]">Any dispute arising from these terms shall be resolved through binding arbitration in accordance with the Arbitration and Conciliation Act, 1996. The seat of arbitration will be Pune, Maharashtra, India. The decision of the arbitrator will be final and binding on all parties.</p> <hr className="my-4" />
      </div>
    </>
  );
}
