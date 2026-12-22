import { motion as M } from 'motion/react'
import { Mail } from 'lucide-react'
import { useLanguage } from '../context/language'
import { translations } from '../constants/translations'

const CopyEmailButton = () => {
    const email = 'fariditb159@gmail.com'
    const { lang } = useLanguage()
    const t = translations[lang].about

    return (
        <M.a
            href={`mailto:${email}`}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 1.05 }}
            className='relative inline-flex items-center justify-center gap-2 px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden'
        >
            <Mail className='size-4 shrink-0' />
            <span>{t.sendEmail}</span>
        </M.a>
    )
}

export default CopyEmailButton
