import React from 'react'
import { Timeline } from '../components/Timeline'
import { getExperiences } from '../constants/data'
import { useLanguage } from '../context/language'

const Experiences = () => {
    const { lang } = useLanguage()
    const localizedExperiences = getExperiences(lang)

    return (
        <section className='w-full'>
            <Timeline data={localizedExperiences} />
        </section>
    )
}

export default Experiences
