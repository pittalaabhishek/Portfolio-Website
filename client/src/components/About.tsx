export default function About() {
  return (
    <section id="about" className="py-20 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="about-title">About Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="about-subtitle">
            Passionate software engineer with expertise in full-stack development and cloud technologies
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern tech office environment with developers collaborating" 
              className="rounded-lg shadow-lg w-full h-auto" 
              data-testid="about-image"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-6" data-testid="about-heading">
              Full-Stack Developer & Problem Solver
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="about-description">
              Based in Hyderabad, India, I'm a Software Development Engineer with a passion for creating efficient, scalable solutions. 
              With experience across multiple programming languages and frameworks, I specialize in building robust web applications 
              and optimizing system performance.
            </p>
            <div className="space-y-4">
              <div className="flex items-center" data-testid="about-location">
                <i className="fas fa-map-marker-alt text-primary w-6"></i>
                <span className="text-muted-foreground">Hyderabad, Telangana, India</span>
              </div>
              <div className="flex items-center" data-testid="about-education">
                <i className="fas fa-graduation-cap text-primary w-6"></i>
                <span className="text-muted-foreground">B.Tech Information Technology (CGPA: 7.95/10.0)</span>
              </div>
              <div className="flex items-center" data-testid="about-leetcode">
                <i className="fas fa-trophy text-primary w-6"></i>
                <span className="text-muted-foreground">600+ LeetCode Problems Solved</span>
              </div>
              <div className="flex items-center" data-testid="about-speedcubing">
                <i className="fas fa-cube text-primary w-6"></i>
                <span className="text-muted-foreground">Speed Cubing: Sub-20 seconds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
