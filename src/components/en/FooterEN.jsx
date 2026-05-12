const FooterEN = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
        <div className="container">
            <div className="grid md:grid-cols-3 gap-12 mb-12">
                <div>
                    <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
                        Lifelong Learning Initiative
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                        An educational platform aiming to spread knowledge and develop skills for everyone, to build a better future.
                    </p>
                </div>
                <div>
                    <h4 className="text-xl font-bold mb-6">Quick Links</h4>
                    <ul className="space-y-3 text-gray-400">
                        <li><a href="#vision" className="hover:text-primary-light transition-colors">Vision</a></li>
                        <li><a href="#courses" className="hover:text-primary-light transition-colors">Courses</a></li>
                        <li><a href="#partners" className="hover:text-primary-light transition-colors">Partners</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-xl font-bold mb-6">Contact Info</h4>
                    <div className="space-y-3 text-gray-400">
                        <p>info@example.com</p>
                        <p>+965 1234 5678</p>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Lifelong Learning Initiative. All rights reserved.</p>
            </div>
        </div>
    </footer>
  );
};

export default FooterEN;
