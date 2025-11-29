import React, { useRef, useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { useAnimateOnScroll } from '../hooks/useAnimateOnScroll';

type Category = 'kafa' | 'pivo' | 'sokovi';

export const Gallery = React.forwardRef<HTMLElement>((props, ref) => {
    const [activeCategory, setActiveCategory] = useState<Category>('kafa');
    const sectionRef = useRef<HTMLDivElement>(null);
    const isVisible = useAnimateOnScroll(sectionRef);

    const categories: {id: Category, label: string}[] = [
        { id: 'kafa', label: '☕ Kafa' },
        { id: 'pivo', label: '🍺 Pivo' },
        { id: 'sokovi', label: '🍹 Sokovi' }
    ];

    return (
        <section ref={ref} id="menu" className="py-24 bg-spirit-green text-spirit-light">
            <div className="container mx-auto px-4 max-w-3xl" ref={sectionRef}>
                <div className={`text-center mb-16 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-spirit-beige mb-4">Naša Ponuda</h2>
                    <p className="text-spirit-light/80">Istražite deo našeg cenovnika</p>
                </div>

                {/* Tabs */}
                <div className={`flex justify-center mb-12 gap-4 flex-wrap transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                                activeCategory === cat.id 
                                ? 'bg-spirit-terra text-white shadow-lg scale-105' 
                                : 'bg-white/10 text-gray-300 hover:bg-white/20'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Menu List */}
                <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 transition-all duration-500 min-h-[400px]`}>
                    <div className="space-y-6">
                        {MENU_ITEMS[activeCategory].map((item, index) => (
                            <div key={index} className="flex justify-between items-end border-b border-white/10 pb-2 group hover:border-spirit-terra/50 transition-colors">
                                <span className="text-lg font-medium">{item.name}</span>
                                <div className="flex-1 mx-4 border-b border-dotted border-white/20 mb-1 group-hover:border-spirit-terra/30"></div>
                                <span className="text-spirit-terra font-bold text-lg">{item.price}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 text-center text-sm text-gray-400 italic">
                        *Cene su izražene u RSD sa PDV-om. Kompletna ponuda dostupna u lokalu.
                    </div>
                </div>
            </div>
        </section>
    );
});