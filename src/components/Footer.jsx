import { FaLinkedinIn, FaFacebookF, FaInstagram, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-10 pb-6 relative">
      {/* <h3 className="flex items-center text-xl font-bold gap-2 mb-3 justify-center md:justify-start md:ml-6">
        <img src="/logo2.png" alt="Weko" className="w-10 h-10" />
        WEKO
      </h3> */}
      <div className="max-w-7xl mx-auto px-6">

        <div className="w-full md:w-[86%] mx-auto flex flex-col md:flex-row  gap-6 mb-10 justify-between items-center">
          <span className="w-fill flex flex-col items-center gap-4">
            <img src="FIU.png" alt="" className="w-10 h-10 rounded-full shadow-[0_0_40px_rgba(255,215,0,0.4)] hover:scale-[1.1] transition-all duration-500 ease-in-out" />
            <p>FIU Registered</p>
          </span>
          <span className="w-fill flex flex-col items-center gap-4">
            <img src="shield.jpg" alt="" className="w-10 h-10 rounded-full shadow-[0_0_40px_rgba(255,215,0,0.4)] hover:scale-[1.1] transition-all duration-500 ease-in-out" />
            <p>ISO/IEC 27001:20022</p>
          </span>
          <span className="w-fill flex flex-col items-center gap-4">
            <img src="certified.png" alt="" className="w-10 h-10 rounded-full shadow-[0_0_40px_rgba(255,215,0,0.4)] hover:scale-[1.1] transition-all duration-500 ease-in-out" />
            <p>ISO 9001:2015</p>
          </span>
          <span className="w-fill flex flex-col items-center gap-4">
            <img src="bank.png" alt="" className="w-10 h-10 rounded-full shadow-[0_0_40px_rgba(255,215,0,0.4)] hover:scale-[1.1] transition-all duration-500 ease-in-out" />
            <p>ISO 55000:2024</p>
          </span>
        </div>

        <span className="border border-white/15 w-full flex mb-8"></span>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-lef mx-auto">

          {/* Branding */}
          <div>
            <div className="bg-white/15 p-4 rounded-xl borde border-whie/10 gap-2 flex flex-col">
              <p className="text-sm"><strong>COMPANY NAME:</strong> Weko Enterprises LLP</p>
              <p className="text-sm"><strong>GSTIN:</strong> —</p>
              <p className="text-sm"><strong>COMPLIANCE OFFICER:</strong> —</p>
              <p className="text-sm">
                <strong>CONTACT:</strong>{" "}
                <a href="tel:+916350670245" className="hover:text-gray-300">+91 63506 70245</a>
              </p>
              <p className="text-sm"><strong>ACCESSIBILITY NODAL OFFICER:</strong> —</p>
              <p className="text-sm">
                <strong>CONTACT:</strong>{" "}
                <a href="tel:+919414535030" className="hover:text-gray-300">+91 94145 35030</a>
              </p>
              <p className="text-sm">
                <strong>EMAIL:</strong>{" "}
                <a href="mailto:help@weko.in" className="hover:text-gray-300">help@weko.in</a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-lg font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm md:mt-9">
              <li><a href="/about" className="hover:text-gray-300">About Us</a></li>
              <li><a href="/membership" className="hover:text-gray-300">Membership</a></li>
              <li><a href="/features" className="hover:text-gray-300">Features</a></li>
              <li><a href="/faqs" className="hover:text-gray-300">FAQs</a></li>
              <li><a href="/contact" className="hover:text-gray-300">Contact Us</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h5 className="text-lg font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-sm md:mt-9">
              <li><a href="/disclaimer" className="hover:text-gray-300">Disclaimer</a></li>
              <li><a href="/disclosure" className="hover:text-gray-300">Disclosure</a></li>
              <li><a href="/grievance-policy" className="hover:text-gray-300">Grievance Policy</a></li>
              <li><a href="/termsOfUse" className="hover:text-gray-300">Terms & Conditions</a></li>
              <li><a href="/privacyPolicy" className="hover:text-gray-300">Privacy Policy</a></li>
              <li><a href="/refundPolicy" className="hover:text-gray-300">Refund Policy</a></li>
              <li><a href="/careers" className="hover:text-gray-300">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-lg font-semibold mb-4">Contact Us</h5>

            <div className="mt-8">
              <p className="text-sm mb-2">
                <strong>Call Us:</strong><br />
                <a href="tel:+916350670245" className="hover:text-gray-300">+91 63506 70245</a><br />
                <a href="tel:+917850934748" className="hover:text-gray-300">+91 78509 34748</a>
              </p>

              <p className="text-sm mb-2">
                <strong>Working Hours:</strong><br />
                10:00 AM – 6:00 PM (Mon - Fri)
              </p>

              <p className="text-sm mb-2">
                <strong>WhatsApp:</strong><br />
                <a href="https://wa.me/91911155526" className="hover:text-gray-300">+91 91115 5526</a>
              </p>

              <p className="text-sm">
                <strong>Email:</strong><br />
                <a href="mailto:help@weko.in" className="hover:text-gray-300">help@weko.in</a>
              </p>
            </div>

          </div>
        </div>

        {/* Risk Disclosure */}
        <div className="mt-10 text-center md:text-left">
          <p className="text-xs text-gray-300 leading-relaxed">
            <strong>Full Risk Disclosure:</strong> Trading involves substantial risk and is not suitable for every investor.
            Only risk capital should be used for trading. Past performance does not guarantee future results.
          </p>
          <hr className="border-white/20 my-4" />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">&copy; 2025 Weko. All rights reserved.</p>

          <div className="flex gap-4 text-lg">
            <a href="#" className="hover:text-gray-300"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-gray-300"><FaFacebookF /></a>
            <a href="#" className="hover:text-gray-300"><FaInstagram /></a>
            <a href="#" className="hover:text-gray-300"><FaXTwitter /></a>
            <a href="#" className="hover:text-gray-300"><FaWhatsapp /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}