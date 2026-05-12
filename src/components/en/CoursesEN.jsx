import Image from 'next/image';

const CoursesEN = ({ onEnroll }) => {
    const courses = [
        {
            id: 1,
            title: "Programming Basics",
            duration: "4 weeks",
            img: "/assets/center_tech.png",
            imgAlt: "Coding"
        },
        {
            id: 2,
            title: "Digital Marketing",
            duration: "6 weeks",
            img: "/assets/center_business.png",
            imgAlt: "Marketing"
        },
        {
            id: 3,
            title: "Soft Skills",
            duration: "2 weeks",
            img: "/assets/vision_image.png",
            imgAlt: "Soft Skills"
        }
    ];

    return (
        <section id="courses" className="py-24 bg-gradient-to-br from-primary-dark to-primary text-white relative overflow-hidden">
             {/* Background Pattern */}
             <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

             <div className="container relative z-10">
                <div className="mb-12">
                     <h2 className="text-4xl font-black mb-2">Free Courses</h2>
                     <p className="text-white/80 text-xl">Start your educational journey now at no cost</p>
                </div>

                <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide snap-x">
                    {courses.map((course) => (
                        <div key={course.id} className="min-w-[320px] bg-white dark:bg-slate-800 rounded-2xl overflow-hidden snap-start shadow-xl text-text-main dark:text-gray-100">
                             <div className="relative h-[200px]">
                                 <span className="absolute top-4 left-4 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-bold z-10 shadow-md">
                                     Free
                                 </span>
                                 <Image 
                                    src={course.img} 
                                    alt={course.imgAlt} 
                                    fill 
                                    className="object-cover"
                                 />
                             </div>
                             <div className="p-6">
                                 <h4 className="text-xl font-bold mb-2">{course.title}</h4>
                                 <p className="text-text-muted text-sm mb-4 bg-gray-100 dark:bg-slate-700 inline-block px-3 py-1 rounded-lg">
                                    ⏱ {course.duration}
                                 </p>
                                 <button 
                                    onClick={() => onEnroll(course)}
                                    className="block w-full text-primary font-bold text-center border-t border-gray-100 dark:border-gray-700 pt-4 mt-2 hover:text-primary-dark transition-colors"
                                 >
                                     Enroll Now &rarr;
                                 </button>
                             </div>
                        </div>
                    ))}
                </div>
             </div>
        </section>
    );
};

export default CoursesEN;
