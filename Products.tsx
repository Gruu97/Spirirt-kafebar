import React, { useRef } from 'react';
import { FEATURES_DATA } from '../constants';
import { useAnimateOnScroll } from '../hooks/useAnimateOnScroll';

interface FeatureItemProps {
    feature: typeof FEATURES_DATA[number];
    index: number;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ feature, index }) => {
    const itemRef = useRef<HTMLDivElement>(null);
    const isVisible = useAnimateOnScroll(itemRef, 0.2);
    const isEven = index % 2 === 0;

    return (
        <div ref={itemRef} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 mb-24 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className={`flex-1 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                <div className="relative group">
                    <div className={`absolute inset-0 border-4 border-spirit-terra rounded-2xl transform transition-transform duration-500 ${isEven ? 'translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2' : '-translate-x-4 -translate-y-4 group-hover:-translate-x-2 group-hover:-translate-y-2'} z-0`}></div>
                    <img 
                        src={feature.image} 
                        alt={feature.title} 
                        className="relative z-10 w-full h-[400px] object-cover rounded-2xl shadow-xl transform transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                </div>
            </div>
            <div className={`flex-1 ${isEven ? 'md:order-2 text-left' : 'md:order-1 text-left md:text-right'}`}>
                <h3 className="text-3xl font-heading font-bold text-spirit-green mb-4">{feature.title}</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">{feature.description}</p>
                <a href="#menu" className="inline-block text-spirit-terra font-bold border-b-2 border-spirit-terra hover:text-spirit-green hover:border-spirit-green transition-colors pb-1">
                    {feature.linkText} &rarr;
                </a>
            </div>
        </div>
    );
}

export const Products = React.forwardRef<HTMLElement>((props, ref) => {
    return (
        <section ref={ref} id="features" className="py-20 bg-spirit-light relative overflow-hidden">
            {/* Background Wave */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-10 pointer-events-none">
                <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-spirit-green fill-current">
                    <path d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {FEATURES_DATA.map((feature, index) => (
                    <FeatureItem key={index} feature={feature} index={index} />
                ))}
            </div>
        </section>
    );
});