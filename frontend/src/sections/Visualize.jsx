import React, { useEffect, useRef, useState } from "react";

const Visualize = () => {
  const sectionRef = useRef(null);

  const fullTitle = "Visualize and innovate with our AI Tools";
  const brownPhrase = "AI Tools";
  const brownStartIndex = fullTitle.indexOf(brownPhrase);

  const [typedTitle, setTypedTitle] = useState("");
  const [hasAnimated, setHasAnimated] = useState(false); // ensure animation runs only once
  const [showParagraph, setShowParagraph] = useState(false);

  // Trigger animation only when section is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      {
        threshold: 0.3, // 30% of section visible
      }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [hasAnimated]);

  // Typing animation & paragraph slide after section becomes visible
  useEffect(() => {
    if (!hasAnimated) return;

    let index = 0;
    const typingSpeed = 60; // ms per character

    const interval = setInterval(() => {
      setTypedTitle(fullTitle.slice(0, index + 1));
      index++;

      if (index === fullTitle.length) {
        clearInterval(interval);
      }
    }, typingSpeed);

    // Show paragraph a bit after typing starts
    const paraTimeout = setTimeout(() => {
      setShowParagraph(true);
    }, 400);

    return () => {
      clearInterval(interval);
      clearTimeout(paraTimeout);
    };
  }, [hasAnimated, fullTitle]);

  // Split current typed text into normal + brown part
  const typedLen = typedTitle.length;
  let normalText = typedTitle;
  let brownText = "";

  if (brownStartIndex !== -1 && typedLen > brownStartIndex) {
    normalText = typedTitle.slice(0, brownStartIndex);
    brownText = typedTitle.slice(brownStartIndex);
  }

  return (
    <section
      ref={sectionRef}
      className="
        relative w-full min-h-screen text-white flex items-center
       bg-gradient-to-tl from-black via-black to-amber-950/90
      "
    >
      {/* BACKGROUND IMAGE FOR MOBILE */}
      <div
        className="
          absolute inset-0 md:hidden
          bg-[url('/network1.jpg')]
          bg-cover bg-center opacity-60
        "
      ></div>

      <div
        className="
          mx-auto w-full 
          flex flex-col md:flex-row items-center justify-between
          relative z-10
        "
      >
        {/* LEFT TEXT SECTION */}
        <div className="w-full md:w-1/2 max-w-xl ml-16 md:pl-10">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            <span>{normalText}</span>
            <span className="text-[#d4765a]">{brownText}</span>
          </h2>

          <p
            className={`
              mt-6 text-sm md:text-base text-gray-300
              transform transition-all duration-700 ease-out
              ${showParagraph ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"}
            `}
          >
            Experience the future. Discover smarter ways to build and interact
            with your AI-powered experiences. Bring data to life with stunning
            network visualizations and smooth, modern UIs.
          </p>
        </div>

        {/* RIGHT IMAGE FOR DESKTOP */}
        <div className="hidden md:flex w-1/2 justify-end">
          <img
            src="/network1.jpg"
            alt="Network Visualization"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Visualize;
