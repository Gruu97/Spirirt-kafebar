import React from 'react';
import { SOCIAL_LINKS } from '../constants';

export const Footer: React.FC = () => {
    return (
        <footer id="contact" className="bg-spirit-beige pt-0 text-spirit-dark">
            {/* Map Section */}
            <div className="w-full h-[400px] border-b-8 border-spirit-green bg-gray-200">
                 <iframe 
                    src="https://maps.google.com/maps?q=Spirit+kafe+bar+Zaplanjska+86a+Beograd&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="100%" 
                    className="filter grayscale-[10%] contrast-[1.1] border-0"
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Spirit Location"
                ></iframe>
            </div>

            {/* Info Section */}
            <div className="bg-spirit-beige py-12 md:py-16 relative">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                        
                        {/* Hours */}
                        <div className="text-center md:text-left">
                            <h4 className="font-heading text-2xl font-bold text-spirit-green mb-6">Radno Vreme</h4>
                            <ul className="space-y-4 text-gray-700">
                                <li className="flex justify-between border-b border-spirit-green/10 pb-2">
                                    <span>Pon - Čet</span> <strong>09:00 - 23:00</strong>
                                </li>
                                <li className="flex justify-between border-b border-spirit-green/10 pb-2">
                                    <span>Pet - Sub</span> <strong>09:00 - 01:00</strong>
                                </li>
                                <li className="flex justify-between border-b border-spirit-green/10 pb-2">
                                    <span>Nedelja</span> <strong>09:00 - 23:00</strong>
                                </li>
                            </ul>
                        </div>

                        {/* Floating Card - Address */}
                        <div className="relative md:-mt-32 z-10">
                            <div className="bg-spirit-green text-white p-8 rounded-xl shadow-2xl text-center flex flex-col items-center gap-4">
                                <span className="text-4xl">📍</span>
                                <h3 className="font-heading text-2xl font-bold text-spirit-terra">Adresa</h3>
                                <p className="text-lg opacity-90">Zaplanjska 86a<br/>Beograd, Voždovac</p>
                                <a 
                                    href="https://maps.google.com/?q=Zaplanjska+86a" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="mt-2 border border-spirit-terra text-spirit-terra px-6 py-2 rounded-full text-sm uppercase font-semibold hover:bg-spirit-terra hover:text-white transition-colors"
                                >
                                    Pogledaj na mapi
                                </a>
                            </div>
                        </div>

                        {/* Contact */}
                        <div className="text-center md:text-right flex flex-col items-center md:items-end">
                            <h4 className="font-heading text-2xl font-bold text-spirit-green mb-6">Kontakt</h4>
                            <div className="flex flex-col gap-4 w-full sm:w-auto">
                                <a href="tel:+381647000520" className="bg-spirit-green text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1a363a] transition-all transform hover:-translate-y-1 shadow-md">
                                    📞 064 700 0520
                                </a>
                                <a href="https://instagram.com/spirit_kafebar" target="_blank" rel="noreferrer" className="border-2 border-spirit-green text-spirit-green px-8 py-3 rounded-full font-semibold hover:bg-spirit-green hover:text-white transition-all transform hover:-translate-y-1">
                                    📸 Instagram
                                </a>
                            </div>
                        </div>

                    </div>
                    
                    <div className="mt-16 pt-8 border-t border-spirit-green/10 text-center text-gray-500 text-sm">
                        <p>© {new Date().getFullYear()} Spirit Kafebar. Created with ❤️ for Jerković.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};