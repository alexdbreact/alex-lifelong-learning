import Image from 'next/image';

const VisionAR = () => {
    return (
        <section id="vision" className="py-24 bg-gradient-to-b from-bg-body to-white">
            <div className="container">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-4xl font-black text-primary-dark mb-8 relative inline-block after:content-[''] after:block after:w-[60px] after:h-[6px] after:bg-accent after:mt-4 after:rounded-full">
                            رؤيتنا
                        </h2>
                        <p className="text-xl leading-relaxed text-text-main/80">
                            أن تكون مدينة الإسكندرية المنارة الرائدة في توفير فرص التعلم مدى الحياة، وسد الفجوة بين التعليم الأكاديمي واحتياجات سوق العمل المتغيرة، لبناء مجتمع معرفي متطور.
                        </p>
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="relative w-full h-[350px] rounded-2xl overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform duration-500">
                             <Image 
                                src="/assets/vision_image.png" 
                                alt="Vision" 
                                fill 
                                className="object-cover"
                             />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionAR;
