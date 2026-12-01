"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["amazing", "new", "wonderful", "beautiful", "smart"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <section
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-4 py-24 text-sm text-[#050040]"
      aria-label="This is something amazing"
      style={{
        backgroundImage:
          'linear-gradient(rgba(5, 0, 64, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(5, 0, 64, 0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-white via-white/75 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-white via-white/75 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="container mx-auto">
        <div className="flex items-center justify-center flex-col">
          <div>
            <button type="button" className="mx-auto flex max-w-full items-center gap-2 rounded-full border border-slate-300 px-4 py-2 hover:border-slate-400/70">
              Read our launch article <MoveRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-col items-center">
            <h2 className="mx-auto mt-8 max-w-[850px] text-center text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
              <span className="text-inherit">This is something</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold"
                    initial={{ opacity: 0, y: -100 }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-center text-sm md:text-base">
              Managing a small business today is already tough. Avoid further
              complications by ditching outdated, tedious trade methods. Our
              goal is to streamline SMB trade, making it easier and faster than
              ever.
            </p>
          </div>
          <div className="mx-auto mt-6 flex w-full flex-wrap items-center justify-center gap-3">
            <button type="button" className="mec-hero-brochure">
              Jump on a call <PhoneCall className="w-4 h-4" />
            </button>
            <button type="button" className="mec-hero-apply">
              Sign up here <MoveRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Hero };
