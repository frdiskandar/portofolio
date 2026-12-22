import React from 'react'
import { FlipWords } from './FlipWords'
import { motion as M } from 'motion/react'
import { useLanguage } from '../context/language'
import { translations } from '../constants/translations'

const HeroText = () => {
    const { lang } = useLanguage()
    const t = translations[lang].hero
    const variants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0 },
    }
    return (
        <div className='z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text'>
            {/* desktop view */}
            <div className="flex-col hidden md:flex c-space">
                <M.h1 className='text-4xl font-medium'
                    variants={variants}
                    initial='hidden'
                    animate='visible'
                    transition={{ delay: 1 }}
                >{t.desktopGreeting}</M.h1>
                <M.div className="flex flex-col items-start"
                    variants={variants}
                    initial='hidden'
                    animate='visible'
                    transition={{ delay: 1.2 }}>
                    <M.p className='text-5xl font-medium text-neutral-300'
                        variants={variants}
                        initial='hidden'
                        animate='visible'
                        transition={{ delay: 1.5 }}>{t.desktopLeadLine1} <br /> {t.desktopLeadLine2}</M.p>
                    <M.div
                        variants={variants}
                        initial='hidden'
                        animate='visible'
                        transition={{ delay: 1.5 }}
                    ><FlipWords key={lang} words={t.words} className={"font-black text-white text-8xl"} /></M.div>
                    <M.p className='text-6xl font-medium text-neutral-300'
                        variants={variants}
                        initial='hidden'
                        animate='visible'
                        transition={{ delay: 1.8 }}>{t.desktopSuffix}</M.p>
                </M.div>
            </div>
            {/* mobile view */}
            <div className="flex-col flex space-y-6 md:hidden">
                <M.p className="text-4xl font-medium"
                    variants={variants}
                    initial='hidden'
                    animate='visible'
                    transition={{ delay: 1 }}>{t.mobileGreeting}</M.p>
                <div>
                    <M.p className='text-5xl font-black text-neutral-300'
                        variants={variants}
                        initial='hidden'
                        animate='visible'
                        transition={{ delay: 1.2 }}>{t.mobileLead}</M.p>
                    <M.div
                        variants={variants}
                        initial='hidden'
                        animate='visible'
                        transition={{ delay: 1.5 }}><FlipWords key={lang} words={t.words} className={'font-bold text-white text-7xl'} /></M.div>
                    <M.p className='text-4xl font-black text-neutral-300'
                        variants={variants}
                        initial='hidden'
                        animate='visible'
                        transition={{ delay: 1.8 }}>{t.mobileSuffix}</M.p>
                </div>
            </div>
        </div>
    )
}

export default HeroText
