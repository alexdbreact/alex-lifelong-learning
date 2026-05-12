"use client";
import { useTransform, useMotionValue, animate, motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const AnimatedNumber = ({ value }) => {
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);

    useEffect(() => {
        const animation = animate(count, value, { duration: 2 });
        return animation.stop;
    }, [count, value]);

    return <motion.span>{rounded}</motion.span>;
};

const StatCard = ({ value, label, suffix = "" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    
    return (
        <div ref={ref} className="glass-card p-6 md:p-8 rounded-3xl text-center relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
             <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-accent to-transparent opacity-50" />
            <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-primary to-accent mb-4 flex justify-center items-center gap-1">
                {isInView && <AnimatedNumber value={value} />}
                {suffix && <span>{suffix}</span>}
            </div>
            <p className="text-lg md:text-xl font-bold text-gray-700 dark:text-gray-300">{label}</p>
        </div>
    );
};

const StatisticsAR = () => {
    const stats = [
        { label: "عدد المراكز", value: 8 },
        { label: "عدد الشركاء", value: 12 },
        { label: "عدد المستفيدين", value: 850325, suffix: "+" },
        { label: "عدد الدورات", value: 50, suffix: "+" }
    ];

    return (
        <section className="py-20 relative">
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 -z-10" />
            <div className="container">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {stats.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatisticsAR;
