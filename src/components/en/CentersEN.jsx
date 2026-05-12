const CentersEN = () => {
    const centers = [
        {
            title: "Tech & Innovation Hub",
            desc: "Specializing in programming courses, digital transformation, and AI.",
            img: "/assets/center_tech.png",
            id: "tech"
        },
        {
            title: "Design & Creativity Center",
            desc: "Workshops in graphic design, editing, and user experience.",
            img: "/assets/center_design.png",
            id: "design"
        },
        {
            title: "Language Institute",
            desc: "Developing language skills for living languages required in the job market.",
            img: "/assets/center_lang.png",
            id: "lang"
        },
        {
            title: "Entrepreneurship Center",
            desc: "Programs to support small businesses and develop management skills.",
            img: "/assets/center_business.png",
            id: "business"
        }
    ];

    return (
        <section id="centers" className="py-24 bg-gradient-to-b from-white to-bg-body">
            <div className="container">
                <h2 className="text-4xl font-black text-primary-dark mb-12 text-center relative inline-block after:content-[''] after:block after:w-[60px] after:h-[6px] after:bg-accent after:mt-4 after:rounded-full after:mx-auto w-full">
                    Affiliated Centers
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {centers.map((center) => (
                        <div key={center.id} className="glass-card rounded-2xl overflow-hidden group">
                            <div 
                                className="h-[220px] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style={{ backgroundImage: `url('${center.img}')` }}
                            />
                            <div className="p-6 relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm">
                                <h3 className="text-xl font-bold text-primary mb-2">{center.title}</h3>
                                <p className="text-text-muted text-sm">{center.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CentersEN;
