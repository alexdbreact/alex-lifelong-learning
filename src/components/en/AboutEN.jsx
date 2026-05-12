const AboutEN = () => {
  const cards = [
      { 
        icon: "🎯", 
        title: "Our Mission", 
        text: "Providing high-quality educational content and training resources accessible to everyone, empowering individuals to achieve their full potential." 
      },
      { 
        icon: "🚀", 
        title: "Our Objectives", 
        text: "Promoting a culture of continuous learning, developing digital and professional skills, and supporting innovation and creativity." 
      },
      { 
        icon: "💡", 
        title: "Our Values", 
        text: "Excellence, Inclusivity, Innovation, and Social Responsibility." 
      }
  ];

  return (
      <section id="about" className="py-24">
          <div className="container">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                  {cards.map((card, index) => (
                      <div key={index} className="glass-card p-10 rounded-2xl">
                          <div className="text-6xl mb-6">{card.icon}</div>
                          <h3 className="text-2xl font-bold text-primary mb-4">{card.title}</h3>
                          <p className="text-lg text-text-muted">{card.text}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>
  );
};

export default AboutEN;
