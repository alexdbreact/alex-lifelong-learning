const FooterAR = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
        <div className="container">
            <div className="grid md:grid-cols-3 gap-12 mb-12">
                <div>
                    <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
                        مبادرة التعلم مدى الحياة
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                        منصة تعليمية تهدف إلى نشر المعرفة وتطوير المهارات للجميع، لبناء مستقبل أفضل.
                    </p>
                </div>
                <div>
                    <h4 className="text-xl font-bold mb-6">روابط سريعة</h4>
                    <ul className="space-y-3 text-gray-400">
                        <li><a href="#vision" className="hover:text-primary-light transition-colors">الرؤية</a></li>
                        <li><a href="#courses" className="hover:text-primary-light transition-colors">الدورات</a></li>
                        <li><a href="#partners" className="hover:text-primary-light transition-colors">الشركاء</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-xl font-bold mb-6">معلومات التواصل</h4>
                    <div className="space-y-3 text-gray-400">
                        <p>info@example.com</p>
                        <p dir="ltr" className="text-right sm:text-left">+965 1234 5678</p>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} مبادرة التعلم مدى الحياة. جميع الحقوق محفوظة.</p>
            </div>
        </div>
    </footer>
  );
};

export default FooterAR;
