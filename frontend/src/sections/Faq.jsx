import { Element } from "react-scroll";
import { faq } from "../constants/index.js";
import FaqItem from "../components/FaqItem.jsx";

const Faq = () => {
  const halfLength = Math.floor(faq.length / 2);

  return (
    <section className="relative text-white py-24 bg-gradient-to-br from-black via-[#110700]  to-amber-950/90">
      <Element name="FAQ" className="relative">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-4xl text-center mb-12">
            <span className="block text-sm mb-4">
              You've got questions, we've got answers.
            </span>

            {/* heading uses a display font (keeps body fonts unchanged) */}
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-200 drop-shadow-lg">
              Frequently asked questions
            </h2>

            <p className="mt-3 max-w-2xl mx-auto">
              Quick answers about the AI-based SSI Predictor — its data, accuracy, and use cases.
            </p>
          </div>

          {/* center vertical line */}
          <div className="relative">
            {/* hide or minimize the long center line on smaller screens to avoid visual overflow */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#f3f2f2] to-[#494545] opacity-30 z-0 hidden md:block" />

            <div className="relative z-10 flex gap-10 md:flex-row flex-col md:items-start items-center">
              {/* floating logo in the center */}
              <div className="absolute left-1/2 -top-10 transform -translate-x-1/2 z-20">
                <div className="rounded-full w-20 h-20 flex items-center justify-center border-2 border-[#e4e0e0] p-2 bg-gradient-to-b from-[#060507]/60 to-[#060507]/80 shadow-lg">
                  <img src="/faq-logo.svg" alt="logo" className="w-10 h-10" />
                </div>
              </div>

              {/* Column containers: on small screens they should stack and center */}
              <div className="flex-1 space-y-6 pt-12 w-full md:w-auto">
                {faq.slice(0, halfLength).map((item, index) => (
                  <FaqItem key={item.id} item={item} index={index} />
                ))}
              </div>

              <div className="flex-1 space-y-6 pt-12 w-full md:w-auto">
                {faq.slice(halfLength).map((item, index) => (
                  <FaqItem key={item.id} item={item} index={halfLength + index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Element>
    </section>
  );
};

export default Faq;
