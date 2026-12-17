import React from 'react'
import { RevealText, RevealBlock } from './RevealText'

const About = () => {
    const BURN = 2.0 - 1

  return (
    <section className="flex-1 w-full px-5 pt-[12vh]  pb-16 sm:px-8 sm:pb-20 md:px-10 md:pb-24 lg:px-[3vw] lg:pb-[5vw] font-anta">

      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_260px] md:gap-10 lg:grid-cols-[1fr_340px] lg:gap-[4vw] xl:grid-cols-[1fr_30vw] ">

        {/* Photo: first on mobile, right column from tablet up */}
        <div className="photo order-first md:order-last w-full max-w-[17rem] sm:max-w-[21rem] md:max-w-none mx-auto md:ml-auto md:mr-4">
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-[3px] border-purple-600 bg-black/10
                       shadow-[12px_12px_0_0_#9333ea,22px_22px_45px_0_rgba(147,51,234,0.5)]"
          >
            {/* 1st: photo reveal (0.2s to 1.3s) */}
            <RevealBlock className="absolute inset-0" delay={0.2 + BURN } duration={1.1}>
              <img
                src="/profile_photo.png"
                alt="Portrait of Ayush Singh"
                className="h-full w-full object-cover object-top grayscale hover:grayscale-0 transition-[filter] duration-500"
              />
            </RevealBlock>
          </div>
        </div>

        {/* Text */}
        <div className="info w-full">

          {/* Description: starts as the photo's bar is leaving */}
{/* Greeting: small label */}
<div className="hello w-full mt-7 md:mt-0 lg:mt-[0vw]">
  <RevealText
    as="h2"
    delay={1.2}
    className="text-sm sm:text-base md:text-lg lg:text-[1rem] uppercase tracking-[0.2rem] font-[400] leading-[1] md:pt-[5vh]"
  >
    Hello, I am
  </RevealText>
</div>

{/* Name: the big purple line */}
<div className="name w-full">
  <RevealText
    as="h2"
    delay={1.2}
    className="mt-1 text-[2rem] sm:text-[2.6rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] leading-[1.2] font-[500] text-[#9333ea]"
  >
    Ayush Singh
  </RevealText>
</div>

          <div className="description w-full mt-7 md:mt-8 lg:mt-[2vw]">
            <RevealText
              as="h2"
              delay={1.2}
              className="text-[1.5rem] leading-[1.35] font-[400] text-balance sm:text-[1.8rem] md:text-[1.6rem] lg:text-[1.8rem] xl:text-[2.5rem] md:pt-[2vh]"
            >
              AI/ML Engineer and
              Full-Stack Developer passionate about
              building intelligent, scalable, and meaningful
              digital experiences. I work across machine
              learning, generative AI, and web development,
              turning ideas into functional products through
              code, experimentation, and continuous learning.
            </RevealText>
          </div>

          {/* Contacts: after the paragraph */}
          <div className="contacts mt-7 md:mt-8 lg:mt-[2vw]">
            <RevealText
              as="h3"
              delay={2.6}
              className="text-xs sm:text-sm uppercase font-[600] tracking-wider"
            >
              Contacts
            </RevealText>

            <RevealText
              as="a"
            
              delay={2.75}
              className="inline-block mt-1 text-sm sm:text-base md:text-lg break-all"
            >
              ayush.singh102021@gmail.com
            </RevealText>

            <RevealText
              as="h3"
              delay={2.9}
              className="text-sm sm:text-base md:text-lg"
            >
              +91 xxxxxxx
            </RevealText>
          </div>

        </div>

      </div>

    </section>
  )
}

export default About