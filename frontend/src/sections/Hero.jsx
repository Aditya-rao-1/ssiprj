import React from 'react';
import { motion } from 'motion/react';
import Button from "../components/Button.jsx";
import { Element } from "react-scroll";

export default function Hero() {
  const heading = "Introducing you to the";
  const words = heading.split(' ');

  const perWordDelay = 0.12;
  const wordDuration = 0.6;

  return (
    <Element name="Home">
      <header className="w-full h-[1000px] bg-black relative pt-8 overflow-hidden">
        <div
          className="
            w-full h-full mt-8
            bg-[url('/aaa1.jpg')] bg-center bg-cover
            relative
          "
          aria-hidden="true"
        >
         

          <div className="absolute inset-0 top-[70px] flex items-start justify-center pt-6 md:pt-12 z-20">
            <div className="max-w-4xl px-6 text-center">
              <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-[67px] font-extrabold leading-tight text-white drop-shadow-lg">
                {words.map((w, i) => {
                  const delay = i * perWordDelay;
                  return (
                    <motion.span
                      key={i}
                      className="inline-block mr-3 will-change-[transform,filter,opacity]"
                      initial={{ filter: 'blur(10px)', opacity: 0, y: 18 }}
                      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                      transition={{
                        delay,
                        duration: wordDuration,
                        ease: 'easeOut'
                      }}
                    >
                      {w}
                    </motion.span>
                  );
                })}

                <motion.span
                  className="text-[#d4765a]  ml-2 uppercase tracking-wider inline-block will-change-[transform,filter,opacity]"
                  initial={{ filter: 'blur(14px)', opacity: 0, y: 22 }}
                  animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                  transition={{
                    delay: words.length * perWordDelay + 0.06,
                    duration: wordDuration + 0.1,
                    ease: 'easeOut'
                  }}
                  tabIndex={0}
                  role="text"
                  whileHover={{ scale: 1.02 }}
                >
                  SSI Predictor
                </motion.span>
              </h1>

              <motion.p
                className="mt-3 text-sm sm:text-base md:text-lg text-gray-200/90 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: words.length * perWordDelay + 0.25, type: 'tween', duration: 0.5 }}
              >
                Intelligent insights and reliable forecasts — built for clarity and
                action.
              </motion.p>

              <motion.p
                className="flex justify-center items-center gap-14 mt-7 text-sm sm:text-base md:text-lg text-gray-200/90 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: words.length * perWordDelay + 0.25, type: 'tween', duration: 0.5 }}
              >
                {/* navigate to /ssipridictor */}
                <Button href="/tryitnow">Try it now</Button>

                {/* smooth-scroll to the "How to use" element */}
                <Button to="How to use" white>
                  Watch a demo
                </Button>
              </motion.p>

            </div>
          </div>
        </div>
      </header>
    </Element>
  );
}
