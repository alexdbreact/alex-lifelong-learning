const CentersAR = () => {
    const centers = [
        {
            title: "مركز الإسكندرية للتدريب",
            desc: "متخصص في تدريب العاملين بديوان عام المحافظة و الأحياء و المديريات و الجهات التابعة.",
            img: "/assets/atc.jpg",
            id: "atc"
        },
        {
            title: "مراكز محو الأُمية",
            desc: "متخصص في محو أُمية غير المستكملين المراحل التعليمية.",
            img: "/assets/omia.jpg",
            id: "omia"
        },
        {
            title: "مراكز مصر الرقمية",
            desc: "متخصص في مبادرات وزارة الإتصالات و التكنولوجيا.",
            img: "/assets/digitalegypt.jpg",
            id: "de"
        },
        {
            title: "مراكز التكنولوجيا والابتكار",
            desc: "متخصص في الدورات البرمجية والتحول الرقمي والذكاء الاصطناعي.",
            img: "/assets/center_tech.png",
            id: "tech"
        },
        {
            title: "مراكز التصميم والإبداع",
            desc: "ورش عمل في التصميم الجرافيكي، المونتاج، وتجربة المستخدم.",
            img: "/assets/center_design.png",
            id: "design"
        },
        {
            title: "معاهد اللغات والترجمة",
            desc: "تطوير المهارات اللغوية للغات الحية المطلوبة في سوق العمل.",
            img: "/assets/center_lang.png",
            id: "lang"
        },
        {
            title: "مراكز الفنون و الثقافة",
            desc: "تطوير المهارات اللغوية للغات الحية المطلوبة في سوق العمل.",
            img: "/assets/fn.webp",
            id: "art"
        },
        {
            title: "مراكز ريادة الأعمال",
            desc: "برامج لدعم المشاريع الصغيرة وتطوير المهارات الإدارية.",
            img: "/assets/center_business.png",
            id: "business"
        }
    ];

    return (
        <section id="centers" className="py-24 bg-gradient-to-b from-white to-bg-body">
            <div className="container">
                <h2 className="text-4xl font-black text-primary-dark mb-12 text-center relative inline-block after:content-[''] after:block after:w-[60px] after:h-[6px] after:bg-accent after:mt-4 after:rounded-full after:mx-auto w-full">
                    جميع المراكز التابعة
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

export default CentersAR;
