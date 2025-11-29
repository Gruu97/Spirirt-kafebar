import React from 'react';
import { REVIEWS_DATA } from '../constants';

export const Contact = React.forwardRef<HTMLElement>((props, ref) => {
    // Duplicate reviews for smooth infinite loop
    const loopedReviews = [...REVIEWS_DATA, ...REVIEWS_DATA];

    return (
        <section ref={ref} id="reviews" className="py-24 bg-spirit-beige overflow-hidden relative border-t border-spirit-green/10">
            <div className="container mx-auto px-4 mb-16 text-center">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-spirit-terra relative inline-block">
                    Glas Komšiluka
                    <span className="block h-1 w-20 bg-spirit-green mx-auto mt-4 rounded"></span>
                </h2>
            </div>

            <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                <div className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-scroll">
                    {loopedReviews.map((review, index) => (
                        <div key={index} className="w-[350px] md:w-[400px] flex-shrink-0 mx-4">
                            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 h-full flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
                                <div>
                                    <div className="text-yellow-400 text-xl mb-4">⭐⭐⭐⭐⭐</div>
                                    <p className="text-gray-600 italic mb-6 leading-relaxed">"{review.text}"</p>
                                </div>
                                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                    <span className="font-bold text-spirit-green">{review.author}</span>
                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs text-blue-500 font-bold">G</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});