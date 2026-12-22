import React, { useRef } from 'react'
import CopyEmailButton from '../components/CopyEmailButton'
import { Frameworks } from '../components/FrameWorks'
import { PixelateCanvas } from '../components/PixeledCanvas'
import { useLanguage } from '../context/language'
import { translations } from '../constants/translations'

const About = () => {
    const grid2Container = useRef()
    const YearNow = new Date().getFullYear()
    const experience = YearNow - 2025
    const { lang } = useLanguage()
    const t = translations[lang].about

    return (
        <section id='about' className='c-space section-spacing'>
            <h2 className='text-heading'>{t.heading}</h2>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12'>
                {/* grid */}
                <div className="flex items-end grid-default-color grid-1">
                    <img src="assets/coding-pov.avif" alt="coding-img" width={1200} height={700} loading="lazy" decoding="async" className='absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]' />
                    <div className="z-10">
                        <p className='headtext'>{t.introTitle}</p>
                        <p className='subtext'>{t.introText(experience)}</p>
                    </div>
                    <div className='absolute inset-x-0 pointer-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo'></div>
                </div>
                {/* grid 2 */}
                <div className="grid-default-color grid-2">
                    <div ref={grid2Container} className="flex items-center justify-center w-full h-full">
                        <p className='flex items-end text-2xl text-gray-500'>
                            {t.quote}
                        </p>
                    </div>
                </div>
                {/* grid 3 */}
                <div className="grid-black-color grid-3">
                    <div className="w-[50%] relative z-10">
                        <p className="headtext">{t.locationTitle}</p>
                        <p className='subtext'>{t.locationLine1} <br/> {t.locationLine2}</p>
                    </div>
                    <figure className='absolute left-[30%] top-[10%] z-0'>
                        <PixelateCanvas image={"/assets/personal/WhatsApp Image 2025-09-12 at 10.36.32_bb3b048a.jpg"} className={" z-0 absolute top-5 left-1"} height={240} width={400}/>
                    </figure>
                </div>
                {/* grid 4 */}
                <div className="grid-special-color grid-4">
                    <div className="flex flex-col items-center justify-center gap-4 size-full">
                        <p className="text-center headtext">
                            {t.ctaTitle}
                        </p>
                        <CopyEmailButton/>
                    </div>
                </div>
                {/* grid 5 */}
                <div className="grid-default-color grid-5">
                    <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
                        <Frameworks/>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
