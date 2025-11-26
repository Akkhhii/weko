export default function ISOSection() {
  const certifications = [
    {
      title: "FIU Register",
      desc: "We are compliant with anti money laundering laws and registered with the ffinancial Intelligence Unit-India.",
      icon: "FIU.png",
    },
    {
      title: "ISO/IEC 27001:2022",
      desc: "Information Security Management — globally recognized standard ensuring data protection, compliance, and secure operations.",
      icon: "shield.jpg",
    },
    {
      title: "ISO 9001:2015",
      desc: "Quality Management Certification ensuring our systems meet international performance benchmarks.",
      icon: "certified.png",
    },
    {
      title: "ISO 55000:2024",
      desc: "Asset Management System — ensures optimized resource management, operational efficiency, and long-term value creation.",
      icon: "bank.png",
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      
      <h2 className="text-3xl md:text-4xl font-bold text-center tracking-wide mb-16">
        Certified For Global Excellence
      </h2>

      <div className="max-w-8xl mx-auto grid md:grid-cols-2 xl:grid-cols-4 gap-12">

        {certifications.map((item, index) => (
          <div 
            key={index}
            className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 shadow-[0_0_20px_rgba(255,255,255,0.05)] 
                       hover:shadow-[0_0_40px_rgba(255,215,0,0.25)] transition-all duration-500 group"
          >
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <img 
                src={item.icon} 
                className="w-25 h-25 object-contain group-hover:scale-110 transition-all duration-300 drop-shadow-[0_0_20px_rgba(255,215,0,0.4)] rounded-full" 
                alt="ISO icon" 
              />
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-center text-yellow-400 tracking-wide mb-4">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-center text-neutral-300 leading-relaxed text-sm md:text-base">
              {item.desc}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}
