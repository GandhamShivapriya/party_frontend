// About.jsx

import React, { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Volume2 } from "lucide-react";
import leaderImg from "../assets/pruthviRaj.jpeg";

const About = () => {

  // AUDIO REF
  const audioRef = useRef(null);

  // SECTION REF
  const sectionRef = useRef(null);

  // CHECK IF COMPONENT IS IN VIEW
  const isInView = useInView(sectionRef, {
    amount: 0.5,
  });

  // PLAY / PAUSE AUDIO ON SCROLL
  useEffect(() => {

    if (audioRef.current) {

      if (isInView) {

        audioRef.current.play().catch((err) => {
          console.log("Autoplay blocked:", err);
        });

      } else {

        audioRef.current.pause();

      }

    }

  }, [isInView]);

  return (

    <section
      id="about"
      ref={sectionRef}

      className="
        w-full
        bg-white
        dark:bg-gray-950
        transition-colors
        duration-500
        px-4
        py-8
        md:py-12
      "
    >

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}

        className="
          w-full
          bg-white
          dark:bg-gray-900
          shadow-2xl
          rounded-3xl
          overflow-hidden
          transition-colors
          duration-500
        "
      >

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-4">

          {/* CONTENT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}

            className="
              lg:col-span-3
              p-5
              sm:p-6
              md:p-10
              flex
              flex-col
              justify-center
            "
          >

            {/* HEADING */}
            <div className="mb-5">

              <h2
                className="
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  font-extrabold
                  text-gray-900
                  dark:text-white
                  leading-tight
                  transition-colors
                  duration-500
                "
              >
                About Our Vision
              </h2>

              <div
                className="
                  w-20
                  sm:w-24
                  h-1
                  bg-gradient-to-r
                  from-orange-400
                  to-red-500
                  rounded-full
                  mt-3
                "
              ></div>

            </div>

            {/* DESCRIPTION */}
            <p
              className="
                text-gray-600
                dark:text-gray-300
                text-sm
                sm:text-base
                md:text-lg
                leading-6
                sm:leading-7
                mb-8
                max-w-5xl
                transition-colors
                duration-500
              "
            >
              We believe in leadership that inspires people, empowers youth,
              and creates a future built on equality, innovation, and progress.
              Our mission is to connect with every citizen through trust,
              transparency, and action.
            </p>

            {/* AUDIO SECTION */}
            <motion.div
              whileHover={{ scale: 1.01 }}

              className="
                bg-gray-50
                dark:bg-gray-800
                border
                border-gray-200
                dark:border-gray-700
                rounded-2xl
                p-4
                sm:p-5
                shadow-lg
                max-w-3xl
                transition-colors
                duration-500
              "
            >

              {/* AUDIO HEADER */}
              <div className="flex items-center gap-3 mb-4">

                <div className="bg-orange-500 p-2.5 rounded-xl">
                  <Volume2 className="text-white" size={20} />
                </div>

                <div>

                  <h3
                    className="
                      text-gray-900
                      dark:text-white
                      text-lg
                      md:text-xl
                      font-semibold
                      transition-colors
                      duration-500
                    "
                  >
                    Listen to the Message
                  </h3>

                  <p
                    className="
                      text-gray-500
                      dark:text-gray-400
                      text-xs
                      sm:text-sm
                      transition-colors
                      duration-500
                    "
                  >
                    Hear the inspiring vision
                  </p>

                </div>

              </div>

              {/* AUDIO */}
              <audio
                ref={audioRef}
                controls
                loop
                playsInline
                className="w-full"
              >

                <source
                  src="/audio/_Vachadayyo_Sami_Ringtone_(by Fringster.com).mp3"
                  type="audio/mp3"
                />

                Your browser does not support audio.

              </audio>

              {/* SLOGAN */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-5"
              >

                <p
                  className="
                    text-lg
                    sm:text-xl
                    md:text-2xl
                    font-bold
                    text-center
                    italic
                    bg-gradient-to-r
                    from-orange-400
                    via-red-500
                    to-pink-500
                    bg-clip-text
                    text-transparent
                    leading-relaxed
                  "
                >
                  "Together We Rise, Together We Build."
                </p>

              </motion.div>

            </motion.div>

          </motion.div>

          {/* IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}

            className="
              relative
              overflow-hidden
              group
              lg:col-span-1
            "
          >

            <img
              src={leaderImg}
              alt="Leader"

              className="
                w-full
                h-[300px]
                sm:h-[400px]
                lg:h-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

            {/* FLOATING BADGE */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}

              className="
                absolute
                bottom-4
                left-4
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                px-3
                py-2
                rounded-xl
              "
            >

              <p className="text-white text-sm md:text-base font-semibold">
                Voice of the People
              </p>

            </motion.div>

          </motion.div>

        </div>

      </motion.div>

    </section>
  );
};

export default About;