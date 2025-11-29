import React from 'react';

export const Hero = React.forwardRef<HTMLElement>((props, ref) => {
  return (
    <section ref={ref} id="home" className="h-screen flex items-center justify-center relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" 
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1920&auto=format&fit=crop')"}}
      >
        <div className="absolute inset-0 bg-spirit-green/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight mb-6 drop-shadow-lg">
          Tvoj savršen potez: <br/> Vrhunsko pivo, kafa i igre.
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Spirit Kafebar je tvoja oaza za beg od gradske buke u srcu Jerkovića.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
            href="#contact"
            className="inline-block bg-spirit-terra text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-[#b06550] transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
            Rezerviši Sto
            </a>
            <a 
            href="#menu"
            className="inline-block bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-white hover:text-spirit-green transform hover:scale-105 transition-all duration-300"
            >
            Vidi Ponudu
            </a>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-8 h-8 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
      </div>
    </section>
  );
});