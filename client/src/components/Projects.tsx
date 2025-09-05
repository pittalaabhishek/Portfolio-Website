export default function Projects() {
  const projects = [
    {
      title: "Twitter Clone",
      description: "A repository containing a Twitter Clone project, built with a focus on replicating core microblogging functionalities, user interactions, and a real-time feed, leveraging modern web development technologies.",
      technologies: ["Ruby", "Ruby on Rails", "Authentication", "Real-time"],
      github: "https://github.com/pittalaabhishek/Twitter-Clone",
      image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Twitter-like social media feed interface with posts and interactions"
    },
    {
      title: "E-Commerce Application",
      description: "This is a full-featured e-commerce web application inspired by Flipkart, built using React.js for the frontend, Recoil for state management, and Supabase as the backend service for authentication, database management, and real-time features.",
      technologies: ["React.js", "JavaScript", "Recoil", "Supabase"],
      github: "https://github.com/pittalaabhishek/E-COMMERCE",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Online shopping website with product displays and shopping cart features"
    },
    {
      title: "PeerPedia - Q&A Platform",
      description: "A community-driven Q&A platform where users can ask questions, share knowledge, and connect through meaningful discussions. Designed to foster collaborative learning and provide reliable insights on various topics.",
      technologies: ["Ruby", "Ruby on Rails", "PostgreSQL", "Authentication"],
      github: "https://github.com/pittalaabhishek/peerpedia",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Question and answer platform interface similar to Quora with discussion threads"
    },
    {
      title: "Age & Gender Detector",
      description: "A Deep Learning project for detecting Age and Gender developed using Python and Machine Learning. This computer vision application uses advanced ML algorithms to analyze facial features and predict demographic information.",
      technologies: ["Python", "Machine Learning", "Computer Vision", "Deep Learning"],
      github: "https://github.com/pittalaabhishek/age-gender-detector-python",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Woman's face being analyzed by facial recognition and AI technology for age and gender detection"
    },
    {
      title: "E-Commerce with Golang",
      description: "This repository presents an e-commerce platform, developed exclusively in Go. It serves as a foundational implementation of an online retail system, with its core logic built entirely within the Go ecosystem.",
      technologies: ["Go", "Golang", "Backend", "Microservices"],
      github: "https://github.com/pittalaabhishek/e-commerce_with_golang",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Golang backend development workspace with clean code and server architecture"
    },
    {
      title: "Chat Application",
      description: "A simple chat system using Go and gRPC that supports: Unary RPC for private messaging, Server-side streaming for real-time chat room updates, Bidirectional streaming for live group chat. Users can join rooms and communicate in real-time.",
      technologies: ["Go", "gRPC", "Real-time", "Streaming"],
      github: "https://github.com/pittalaabhishek/Chat-Application",
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=450",
      alt: "Mobile phone showing chat conversation with message bubbles and typing interface"
    }
  ];

  const getTechColor = (tech: string) => {
    const colors = {
      "React.js": "bg-primary/10 text-primary",
      "JavaScript": "bg-primary/10 text-primary",
      "Ruby": "bg-destructive/10 text-destructive",
      "Ruby on Rails": "bg-destructive/10 text-destructive",
      "PostgreSQL": "bg-primary/10 text-primary",
      "Authentication": "bg-secondary/10 text-secondary",
      "Real-time": "bg-secondary/10 text-secondary",
      "Recoil": "bg-primary/10 text-primary",
      "Supabase": "bg-secondary/10 text-secondary",
      "Python": "bg-primary/10 text-primary",
      "Machine Learning": "bg-secondary/10 text-secondary",
      "Computer Vision": "bg-primary/10 text-primary",
      "Deep Learning": "bg-secondary/10 text-secondary",
      "Go": "bg-secondary/10 text-secondary",
      "Golang": "bg-secondary/10 text-secondary",
      "Backend": "bg-primary/10 text-primary",
      "Microservices": "bg-secondary/10 text-secondary",
      "gRPC": "bg-primary/10 text-primary",
      "Streaming": "bg-secondary/10 text-secondary"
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
