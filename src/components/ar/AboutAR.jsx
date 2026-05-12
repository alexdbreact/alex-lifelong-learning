const AboutAR = () => {
  const cards = [
      { 
        icon: "🎯", 
        title: "رسالتنا", 
        text: "إشراك جميع الجهات لتقديم محتوى تعليمي وموارد تدريبية عالية الجودة ومتاحة للجميع، لتمكين الأفراد من تحقيق أقصى إمكاناتهم." 
      },
      { 
        icon: "🚀", 
        title: "أهدافنا", 
        text: "تعزيز ثقافة التعلم المستمر، تطوير المهارات الرقمية والمهنية، ودعم الابتكار والإبداع." 
      },
      { 
        icon: "💡", 
        title: "قيمنا", 
        text: "التميز، الشمولية، الابتكار، والمسؤولية المجتمعية." 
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

export default AboutAR;
