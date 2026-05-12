import Image from 'next/image';

const PartnersEN = () => {
  return (
      <section id="partners" className="py-32 min-h-screen relative overflow-hidden flex items-center">
          {/* Video Background */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
          >
            <source src="/assets/mylight.mp4" type="video/mp4" />
          </video>
          
          {/* Semi-transparent overlay for better readability */}
          <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-[1]"></div>
          
          {/* Content */}
          <div className="container relative z-10">
              <h2 className="text-4xl font-black text-white mb-12 text-center relative inline-block after:content-[''] after:block after:w-[60px] after:h-[6px] after:bg-accent after:mt-4 after:rounded-full after:mx-auto w-full drop-shadow-lg">
                  Our Partners
              </h2>
              <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center">
                  {/* Placeholders using configured Next.js Image or simple img if external */}
                  {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="relative w-[150px] h-[80px] bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg hover:bg-white hover:scale-110 transition-all duration-300">
                          <Image 
                            src={`https://placehold.co/150x80/eef2f6/94a3b8?text=Partner+${i}`} 
                            alt={`Partner ${i}`} 
                            fill
                            className="object-contain p-2"
                            unoptimized
                          />
                      </div>
                  ))}
              </div>
          </div>
      </section>
  );
};

export default PartnersEN;
