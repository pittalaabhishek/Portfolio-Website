export default function Contact() {
  const contactMethods = [
    {
      icon: "fas fa-envelope",
      title: "Email",
      value: "pittalaabhishek999@gmail.com",
      href: "mailto:pittalaabhishek999@gmail.com"
    },
    {
      icon: "fab fa-linkedin",
      title: "LinkedIn",
      value: "pittala-abhishek-981388179",
      href: "https://www.linkedin.com/in/pittala-abhishek-981388179/"
    },
    {
      icon: "fab fa-github",
      title: "GitHub",
      value: "pittalaabhishek",
      href: "https://github.com/pittalaabhishek"
    },
    {
      icon: "fas fa-code",
      title: "LeetCode",
      value: "Levi_Ackerman_",
      href: "https://leetcode.com/u/Levi_Ackerman_/"
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="contact-title">Let's Connect</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto" data-testid="contact-description">
          I'm always interested in new opportunities and interesting projects. 
          Whether you have a question or just want to say hi, feel free to reach out!
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <a 
              key={index}
              href={method.href} 
              target={method.href.startsWith('mailto:') ? '_self' : '_blank'}
              rel={method.href.startsWith('mailto:') ? '' : 'noopener noreferrer'}
              className="bg-card p-6 rounded-lg border border-border hover-lift group"
              data-testid={`contact-method-${method.title.toLowerCase()}`}
            >
              <i className={`${method.icon} text-3xl text-primary mb-3 group-hover:scale-110 transition-transform`}></i>
              <h3 className="font-semibold mb-2">{method.title}</h3>
              <p className="text-xs text-muted-foreground break-words">{method.value}</p>
            </a>
          ))}
        </div>
        <div className="text-center">
          <p className="text-muted-foreground mb-4" data-testid="contact-location">Based in Hyderabad, Telangana, India</p>
          <p className="text-sm text-muted-foreground" data-testid="contact-copyright">
            © 2024 Pittala Abhishek. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
