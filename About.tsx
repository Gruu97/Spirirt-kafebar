import React, { useRef } from 'react';
import { useAnimateOnScroll } from '../hooks/useAnimateOnScroll';

export const About = React.forwardRef<HTMLElement>((props, ref) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isVisible = useAnimateOnScroll(sectionRef);

    const animationClasses = `transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    }`;

    return (
        <section ref={ref} id="about" className="py-24 bg-spirit-beige text-center">
            <div className="container mx-auto px-4 max-w-4xl" ref={sectionRef}>
                <div className={animationClasses}>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-spirit-green mb-8 relative inline-block">
                        Kraft Pivo, Specialty Kafa i Društvene Igre
                        <span className="block h-1 w-24 bg-spirit-terra mx-auto mt-4 rounded"></span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
                        Dobrodošli u <span className="font-bold text-spirit-green">Spirit Kafebar</span>, omiljeni <strong>pet-friendly kutak u naselju Braće Jerković</strong>. 
                        Bilo da tražite savršen jutarnji <em>espresso</em>, najbolje domaće <em>zanatsko pivo</em> ili mesto za nezaboravne 
                        <em> board games</em> večeri sa ekipom – mi smo vaša destinacija na Voždovcu.
                    </p>
                </div>
            </div>
        </section>
    );
});