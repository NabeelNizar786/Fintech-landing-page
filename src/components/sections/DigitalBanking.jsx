import mobilImg1 from "../../assets/mobilImg1.png";
import mobilImg2 from "../../assets/mobilImg2.png";
import mobilImg3 from "../../assets/mobilImg3.png";

export default function BankingShowcaseSection() {
  return (
    <section className="bg-[#edf2f7] overflow-hidden relative py-20">
      {/* Background Shapes */}
      <div className="absolute top-10 left-1/3 text-[420px] font-bold text-transparent stroke-text pointer-events-none select-none opacity-20">
        N7
      </div>

      <div className="absolute -left-40 top-96 w-[500px] h-[500px] border border-blue-200 rounded-full opacity-40"></div>
      <div className="absolute -left-20 top-[520px] w-[300px] h-[300px] border border-blue-200 rounded-full opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* FIRST ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-16 mb-32">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-[56px] leading-[62px] font-medium text-black max-w-md">
              Digital banking
              <br />
              out-of-the-box
            </h2>

            <p className="text-gray-500 text-[15px] leading-7 mt-6 max-w-sm">
              N7 helps your financial institution improve the client experience,
              automate and optimize procedures.
            </p>

            <div className="flex items-center gap-6 mt-10">
              <button className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-4 rounded-xl text-sm tracking-wide shadow-lg hover:scale-105 transition">
                REQUEST DEMO
              </button>

              <button className="text-blue-600 text-sm tracking-wide">
                LEARN MORE →
              </button>
            </div>
          </div>

          {/* PHONE IMAGE PLACEHOLDER */}
          <div className="flex justify-center">
            <div className="w-[280px] h-[560px] rounded-[45px] border-[10px] border-black bg-white shadow-2xl relative">
              {/* Camera */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full"></div>

              {/* YOUR IMAGE HERE */}
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                <img
                  src={mobilImg1}
                  alt=""
                  style={{ width: "90%", height: "95%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-sm">
            <h3 className="text-[24px] font-semibold text-black leading-8">
              Fully compliant with regulatory requirement
            </h3>

            <div className="mt-6 border-4 border-gray-400 bg-[#dfe3ea] p-4 text-gray-600 text-sm leading-6">
              N7's governance of risk management with regulations is achieved by
              our risk management framework that is fully integrated to work
              with digital bank's operational-risk protocols and procedures.
            </div>

            <div className="mt-8 space-y-5">
              {[
                "Pre-integrated Security System",
                "Fully Compliant With Regulatory Requirement",
                "Digitally Connected Core",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-600 mt-1"></div>

                  <p className="text-gray-700 text-[15px]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-24 mb-32">
          {/* LEFT CONTENT */}
          <div className="max-w-sm mx-auto lg:ml-auto">
            <h3 className="text-[28px] font-semibold text-black">
              No legacy IT systems
            </h3>

            <p className="text-gray-500 leading-8 mt-6 text-[15px]">
              Our Digital Banking solution and multilayered approach help
              financial institutions take advantage of digital transformation by
              ensuring customer trust and regulatory compliance.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Adaptive & Intelligent API monetization",
                "Ambient User Experience",
                "Cloud-native With lower TCO",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-600 mt-1"></div>

                  <p className="text-gray-700 text-[15px]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* PHONE PLACEHOLDER */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-[260px] h-[520px] rounded-[45px] border-[10px] border-black bg-white shadow-2xl relative">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full"></div>

              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                <img
                  src={mobilImg2}
                  alt=""
                  style={{ width: "90%", height: "95%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* THIRD ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-24">
          {/* PHONE PLACEHOLDER */}
          <div className="flex justify-center">
            <div className="w-[260px] h-[520px] rounded-[45px] border-[10px] border-black bg-white shadow-2xl relative">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full"></div>

              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                <img
                  src={mobilImg3}
                  alt=""
                  style={{ width: "90%", height: "95%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-sm">
            <h3 className="text-[28px] font-semibold text-black">
              No traditional branches
            </h3>

            <p className="text-gray-500 leading-8 mt-6 text-[15px]">
              Our Digital Banking out-of-the-box helps you to accelerate
              innovation while reducing risks and optimising operational costs
              for a seamless branchless experience.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Branchless & Paperless Banking",
                "Digital Transformation Capability",
                "Optimized, Adaptable and Scalable",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-600 mt-1"></div>

                  <p className="text-gray-700 text-[15px]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA SECTION */}
        <div className="mt-40 rounded-[36px] overflow-hidden bg-gradient-to-r from-[#03131f] to-black px-12 py-20 relative">
          {/* Background N7 */}
          <div className="absolute right-10 top-1/2 -translate-y-1/2 text-[260px] font-bold text-blue-900/20 select-none">
            N7
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h2 className="text-white text-[56px] leading-[64px] font-medium">
                Take the full advantage of
                <br />
                going paper-less now.
              </h2>

              <p className="text-gray-400 text-[15px] leading-7 mt-6 max-w-lg">
                N7 helps your financial institution improve the client
                experience, automate and optimize procedures, simplify banking
                operations.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <button className="border border-gray-500 text-white px-10 py-4 rounded-xl hover:bg-white hover:text-black transition">
                CONTACT US
              </button>

              <button className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-10 py-4 rounded-xl shadow-xl hover:scale-105 transition">
                REQUEST DEMO
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stroke Text */}
      <style jsx="true">{`
        .stroke-text {
          -webkit-text-stroke: 1px #3b82f6;
        }
      `}</style>
    </section>
  );
}
