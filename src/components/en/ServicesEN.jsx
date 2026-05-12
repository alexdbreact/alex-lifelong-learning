const ServicesEN = () => {
    const services = [
        {
            num: "01",
            title: "Educational Consulting",
            desc: "Providing advice and guidance for the optimal educational and career path."
        },
        {
            num: "02",
            title: "Training Courses",
            desc: "A wide range of courses in various fields."
        },
        {
            num: "03",
            title: "Interactive Workshops",
            desc: "Practical application of acquired skills with specialized experts."
        },
        {
            num: "04",
            title: "Accredited Certificates",
            desc: "Certificates documenting your achievements and supporting your CV."
        }
    ];

    return (
        <section id="services" className="py-24">
            <div className="container">
                <h2 className="text-4xl font-black text-primary-dark mb-12 text-center relative inline-block after:content-[''] after:block after:w-[60px] after:h-[6px] after:bg-accent after:mt-4 after:rounded-full after:mx-auto w-full">
                    Our Services
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-[5px] h-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="text-6xl font-black text-gray-200 dark:text-gray-700 block mb-4">{service.num}</span>
                            <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                            <p className="text-text-muted">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesEN;
