import React from 'react'
import { Inter } from 'next/font/google'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger, ScrollSmoother } from 'gsap/all'
import gsap from 'gsap'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const inter = Inter({
  subsets: ['cyrillic'],
  weight: ['700']
})

const inter1 = Inter({
  subsets: ['cyrillic'],
  weight: ['100']
})

const Index = () => {

  useGSAP(() => {

    const t1 = gsap.timeline({
      scrollTrigger: {
        trigger: "#section1",
        start: "top 0px",
        end: "bottom 20%",
        scrub: true,
        pin: true
      },
      delay: 3
    });

    

    t1.to("#maintitle", {
      scale: 1.2,
      filter: "blur(8px)",
      opacity: 0
    })

    t1.to("#para1",{
      scale: 1.2,
      filter: "blur(0px)",
      opacity: 1,
      delay: 2
    })

    let smoother = ScrollSmoother.create({
      wrapper: "#index-wrapper",
      content: "#index-content",
      smooth: 2,
      effects: true
    });


  }, [])

  return (
    <div id='index-wrapper' className='w-full min-h-screen'>
      <div id='index-content'>

        {/* section-1 */}
        <div id='section1' className='relative bg-[#331707] w-full min-h-[780px]'>

          <div className='absolute md:left-[220px] lg:left-[350px] xl:left-[550px] 2xl:left-[580px] 2xl:top-[10%]'>
            {/* top-right */}
            <div className='absolute w-5 h-5 bg-[#FFE9D9] left-[175px] top-[135px] rotate-45 lg:w-7 lg:h-7 lg:top-[126px] lg:left-[183px] xl:w-10 xl:h-10 xl:left-[199px] xl:top-[111px]' />
            {/* top-left */}
            <div className='absolute w-5 h-5 bg-[#FFE9D9] left-[125px] top-[135px] rotate-45 lg:w-7 lg:h-7 lg:top-[126px] lg:left-[116px] xl:w-10 xl:h-10 xl:left-[100px] xl:top-[110px]' />
            {/* bottom-right */}
            <div className='absolute w-5 h-5 bg-[#FFE9D9] left-[185px] top-[160px] lg:w-7 lg:h-7 lg:left-[197px] xl:w-10 xl:h-10 xl:left-[220px]' />
            {/* bottom-left */}
            <div className='absolute w-5 h-5 bg-[#FFE9D9] left-[115px] top-[160px] lg:w-7 lg:h-7 lg:left-[103px] xl:w-10 xl:h-10 xl:left-[80px]' />
            {/* top */}
            <div className='absolute w-5 h-5 bg-[#FFE9D9] left-[150px] top-[125px] lg:w-7 lg:h-7 lg:top-[113px] xl:w-10 xl:h-10 xl:top-[90px]' />
            {/* bottom */}
            <div className='absolute w-5 h-5 bg-[#FFE9D9] left-[150px] top-[160px] lg:w-7 lg:h-7 xl:w-10 xl:h-10' />
          </div>

          {/* title */}
          <div className='pt-60 lg:pt-65 xl:pt-80  2xl:pt-95'>

            <div>
              <p id='maintitle' className='absolute text-2xl text-center font-times text-[#FFE9D9] md:px-40 md:text-3xl lg:text-4xl lg:px-60 xl:text-5xl xl:px-90 2xl:text-6xl 2xl:px-80'>The First Media Company crafted For the Digital First generation.</p>
            </div>

            <div id='para1' className='px-5 absolute opacity-0'>
              <div className='flex justify-center'>
                <p className={`${inter.className} text-[#FFE9D9] font-bold text-lg text-center lg:text-xl xl:text-2xl`}>Where innovation meets precision.</p>
              </div>
              <div className='text-center'>
                <p className={`${inter1.className} text-[14px] font-semibold px-5 md:px-40 lg:text-lg lg:px-52 xl:text-xl xl:px-96 `}>
                  Symphonia unites visionary thinkers, creative architects, and analytical
                  experts, collaborating seamlessly to transform challenges into
                  oppurtunities. Together, we deliver tailored solutions that drive impact
                  and inspire growth.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* section-2 */}
        <div className='w-full min-h-[770px] bg-[#CDB9AB] flex justify-center items-center'>

          <div>
            <p className={`${inter.className} text-[#331707] lg:text-xl`}>Your next section goes here.</p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Index