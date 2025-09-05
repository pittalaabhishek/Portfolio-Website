export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "fas fa-code",
      color: "text-primary",
      skills: ["Java", "Golang", "JavaScript", "Ruby", "Python", "C++"]
    },
    {
      title: "Frontend Development",
      icon: "fas fa-palette",
      color: "text-secondary",
      skills: ["React.js", "Vue.js", "HTML5", "CSS3", "Bootstrap", "Responsive Design"]
    },
    {
      title: "Backend Development",
      icon: "fas fa-server",
      color: "text-primary",
      skills: ["Node.js", "Express.js", "Ruby on Rails", "RESTful APIs", "Microservices"]
    },
    {
      title: "Databases",
      icon: "fas fa-database",
      color: "text-secondary",
      skills: ["MySQL", "MongoDB", "SQL", "Supabase", "Database Design"]
    },
    {
      title: "Cloud & DevOps",
      icon: "fas fa-cloud",
      color: "text-primary",
      skills: ["Google Cloud Platform", "Docker", "CI/CD", "Cloud Run", "Jenkins"]
    },
    {
      title: "Tools & Others",
      icon: "fas fa-tools",
      color: "text-secondary",
      skills: ["Git", "GitHub", "VS Code", "Jira", "Agile/Scrum"]
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="skills-title">Technical Skills</h2>
          <p className="text-muted-foreground" data-testid="skills-subtitle">Technologies and tools I work with</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-card p-6 rounded-lg border border-border hover-lift" data-testid={`skill-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="flex items-center mb-4">
                <i className={`${category.icon} ${category.color} text-2xl mr-3`}></i>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className="skill-tag bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm"
                    data-testid={`skill-tag-${skill.toLowerCase().replace(/[.\s+]/g, '-')}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
