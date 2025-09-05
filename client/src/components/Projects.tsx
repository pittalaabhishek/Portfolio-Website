export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Application",
      description: "Built comprehensive e-commerce web application similar to Flipkart using React.js frontend and Supabase backend. Features include user authentication, product listings with advanced filtering, shopping cart management, and real-time order tracking.",
      technologies: ["React.js", "Supabase", "JavaScript"],
      github: "https://github.com/pittalaabhishek/E-COMMERCE",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450",
      alt: "E-commerce development workspace showing product interface design"
    },
    {
      title: "PeerPedia - Quora Clone",
      description: "Developed collaborative web application for knowledge sharing where users can create, edit, and share articles. Built with Ruby on Rails, featuring user registration, authentication, and contribution to shared knowledge base.",
      technologies: ["Ruby on Rails", "PostgreSQL", "Authentication"],
      github: "https://github.com/pittalaabhishek/peerpedia",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450",
      alt: "Ruby development workspace with collaborative platform interface"
    },
    {
      title: "Golang Projects Collection",
      description: "Built 15+ mini and mid-sized projects in Golang including CLI-based todo application, image generator, HTML link parser, file renamer, sitemap crawler, URL shortener, and GCP-deployed services.",
      technologies: ["Golang", "CLI Tools", "GCP", "Microservices"],
      github: "https://github.com/pittalaabhishek/Golang-Projects",
      image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450",
      alt: "Professional coding workspace with Go programming environment"
    }
  ];

  const getTechColor = (tech: string) => {
    const colors = {
      "React.js": "bg-primary/10 text-primary",
      "Supabase": "bg-secondary/10 text-secondary",
      "JavaScript": "bg-primary/10 text-primary",
      "Ruby on Rails": "bg-destructive/10 text-destructive",
      "PostgreSQL": "bg-primary/10 text-primary",
      "Authentication": "bg-secondary/10 text-secondary",
      "Golang": "bg-secondary/10 text-secondary",
      "CLI Tools": "bg-primary/10 text-primary",
      "GCP": "bg-primary/10 text-primary",
      "Microservices": "bg-secondary/10 text-secondary"
    };
    return colors[tech as keyof typeof colors] || "bg-muted/10 text-muted-foreground";
  };

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="projects-title">Featured Projects</h2>
          <p className="text-muted-foreground" data-testid="projects-subtitle">Some of my recent work and contributions</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-card p-6 rounded-lg border border-border hover-lift" data-testid={`project-card-${index}`}>
              <div className="mb-4">
                <img 
                  src={project.image} 
                  alt={project.alt}
                  className="w-full h-48 object-cover rounded-lg" 
                  data-testid={`project-image-${index}`}
                />
              </div>
              <h3 className="text-xl font-semibold mb-3" data-testid={`project-title-${index}`}>{project.title}</h3>
              <p className="text-muted-foreground mb-4 text-sm" data-testid={`project-description-${index}`}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className={`px-2 py-1 rounded text-xs ${getTechColor(tech)}`}
                    data-testid={`project-tech-${index}-${techIndex}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
                data-testid={`project-github-${index}`}
              >
                <i className="fab fa-github mr-2"></i>
                View on GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
