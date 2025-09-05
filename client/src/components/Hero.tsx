export default function Hero() {
  // Get background from localStorage or use default
  const getBackgroundImage = () => {
    if (typeof window !== 'undefined') {
      const storedBackground = localStorage.getItem('selectedBackground');
      if (storedBackground) {
        return storedBackground;
      }
    }
    return "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&h=1080&q=80";
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={getBackgroundImage()} 
          alt="Professional background design" 
          className="w-full h-full object-cover opacity-20" 
        />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="hero-title">
          <span className="gradient-text">Pittala Abhishek</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="hero-subtitle">
          Software Development Engineer crafting scalable solutions with modern technologies
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a 
            href="#contact" 
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            data-testid="button-get-in-touch"
          >
            Get In Touch
          </a>
          <a 
            href="#projects" 
            className="border border-border px-8 py-3 rounded-lg font-medium hover:bg-card transition-colors"
            data-testid="button-view-work"
          >
            View Work
          </a>
        </div>
        <div className="flex justify-center space-x-6">
          <a 
            href="https://www.linkedin.com/in/pittala-abhishek-981388179/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-linkedin"
          >
            <i className="fab fa-linkedin text-2xl"></i>
          </a>
          <a 
            href="https://github.com/pittalaabhishek" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-github"
          >
            <i className="fab fa-github text-2xl"></i>
          </a>
          <a 
            href="mailto:pittalaabhishek999@gmail.com" 
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-email"
          >
            <i className="fas fa-envelope text-2xl"></i>
          </a>
          <a 
            href="https://leetcode.com/u/Levi_Ackerman_/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-leetcode"
          >
            <i className="fas fa-code text-2xl"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
