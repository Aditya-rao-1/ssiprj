import clsx from "clsx";
import { useState, useRef, useEffect } from "react";

const FaqItem = ({ item, index }) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef(null);
  const [maxH, setMaxH] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setMaxH(contentRef.current.scrollHeight);
    }
    const onResize = () => {
      if (contentRef.current) setMaxH(contentRef.current.scrollHeight);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [item.answer]);

  return (
    <div className="relative z-10 w-full">
      {/* grid: collapses to single column on small screens, becomes 3-col on md+ */}
      <div
        onClick={() => setOpen((s) => !s)}
        className="group grid grid-cols-1 md:grid-cols-[56px_1fr_56px] items-center gap-4 cursor-pointer px-4 md:px-6 py-4 rounded-2xl transition-all duration-300 hover:bg-[#ffffff]/5 w-full"
      >
        {/* index (col 1) - hidden on small screens */}
        <div className="hidden md:flex items-start text-[#CFC8C2] text-sm font-medium">
          {index < 10 ? `0${index}` : index}
        </div>

        {/* question (col 2 when md+, full-width on small screens) */}
        <div className="min-w-0">
          <div
            className={clsx(
              // smaller on phones, larger on md+
              "text-base md:text-lg font-semibold transition-colors duration-300 break-words",
              open ? "text-[#CF6B4A]" : "text-[#F8F7F6]"
            )}
          >
            {item.question}
          </div>
        </div>

        {/* icon (col 3) - on small screens this will appear below/after the question */}
        <div
          className={clsx(
            "flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 justify-self-end",
            open
              ? "border-[#CF6B4A] bg-gradient-to-br from-[#CF6B4A]/20 to-ssi-gold/8 shadow-[0_6px_20px_rgba(207,107,74,0.12)]"
              : "border-ssi-line"
          )}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={clsx(
              open ? "text-[#CF6B4A] transform rotate-180" : "text-[#CFC8C2] transform rotate-0",
              "transition-transform duration-300"
            )}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* sliding answer: collapses similarly so answer uses full width on small screens */}
      <div
        className="overflow-hidden transition-[max-height,opacity] duration-400"
        style={{
          maxHeight: open ? maxH + 24 : 0,
          opacity: open ? 1 : 0,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[56px_1fr_56px]">
          <div className="hidden md:block" /> {/* placeholder for col 1 on md+ */}
          <div ref={contentRef} className="px-4 md:px-6 pb-6 pt-4 text-[#CFC8C2] text-sm">
            {item.answer}
          </div>
          <div className="hidden md:block" /> {/* placeholder for col 3 on md+ */}
        </div>
      </div>
    </div>
  );
};

export default FaqItem;
