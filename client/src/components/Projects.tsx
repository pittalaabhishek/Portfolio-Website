export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Application",
      description: "Built comprehensive e-commerce web application similar to Flipkart using React.js frontend and Supabase backend. Features include user authentication, product listings with advanced filtering, shopping cart management, and real-time order tracking.",
      technologies: ["React.js", "Supabase", "JavaScript"],
      github: "https://github.com/pittalaabhishek/E-COMMERCE",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Modern e-commerce shopping interface with products and cart"
    },
    {
      title: "PeerPedia - Quora Clone",
      description: "Developed collaborative web application for knowledge sharing where users can create, edit, and share articles. Built with Ruby on Rails, featuring user registration, authentication, and contribution to shared knowledge base.",
      technologies: ["Ruby on Rails", "PostgreSQL", "Authentication"],
      github: "https://github.com/pittalaabhishek/peerpedia",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Knowledge sharing platform with question and answer interface"
    },
    {
      title: "Golang Projects Collection",
      description: "Built 15+ mini and mid-sized projects in Golang including CLI-based todo application, image generator, HTML link parser, file renamer, sitemap crawler, URL shortener, and GCP-deployed services.",
      technologies: ["Golang", "CLI Tools", "GCP", "Microservices"],
      github: "https://github.com/pittalaabhishek/Golang-Projects",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Terminal and command line interface showcasing CLI applications"
    },
    {
      title: "Task Management System",
      description: "Full-stack task management application with real-time collaboration features. Built with Node.js backend and React frontend, featuring project organization, team collaboration, and progress tracking.",
      technologies: ["Node.js", "React.js", "MongoDB", "Socket.io"],
      github: "https://github.com/pittalaabhishek/task-manager",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Project management dashboard with task boards and collaboration tools"
    },
    {
      title: "Weather Dashboard",
      description: "Interactive weather application with location-based forecasts and real-time updates. Features include weather maps, daily/weekly forecasts, and mobile-responsive design using modern web APIs.",
      technologies: ["JavaScript", "Weather API", "CSS3", "Chart.js"],
      github: "https://github.com/pittalaabhishek/weather-dashboard",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Weather dashboard showing forecast data and interactive charts"
    },
    {
      title: "Portfolio Website",
      description: "Professional portfolio website showcasing projects and skills. Built with modern web technologies, featuring responsive design, smooth animations, and optimized performance.",
      technologies: ["React.js", "TypeScript", "Tailwind CSS", "Vite"],
      github: "https://github.com/pittalaabhishek/portfolio",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Modern portfolio website design with clean layout and responsive interface"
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
      "Microservices": "bg-secondary/10 text-secondary",
      "Node.js": "bg-secondary/10 text-secondary",
      "MongoDB": "bg-primary/10 text-primary",
      "Socket.io": "bg-secondary/10 text-secondary",
      "Weather API": "bg-primary/10 text-primary",
      "CSS3": "bg-secondary/10 text-secondary",
      "Chart.js": "bg-primary/10 text-primary",
      "TypeScript": "bg-primary/10 text-primary",
      "Tailwind CSS": "bg-secondary/10 text-secondary",
      "Vite": "bg-primary/10 text-primary"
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
