export default function Experience() {
  const experiences = [
    {
      title: "Software Development Engineer 1",
      company: "BeautifulCode",
      period: "November 2024 - Present",
      location: "Hyderabad, India",
      achievements: [
        "Optimized Rails application performance by consolidating multiple redundant database queries into single queries, reducing database round-trips and significantly improving execution time",
        "Developed full-stack applications using React.js, Golang, Ruby on Rails, MySQL, RDBMS, REST APIs, and JavaScript",
        "Successfully refactored Rails 4 application by replacing serialized hash columns with normalized relational database tables using foreign keys, ensuring data integrity and Rails 5 compatibility",
        "Designed and containerized full-stack application architecture using Docker with Golang backend and React.js frontend",
        "Deployed cloud-native services on Google Cloud Platform using Cloud SQL and Cloud Run infrastructure"
      ]
    },
    {
      title: "Junior Software Engineer",
      company: "Interactive Brokers",
      period: "November 2022 - December 2023",
      location: "Hyderabad, India",
      achievements: [
        "Developed Interactive Brokers Client Portal Web Application as full-stack developer for international brokerage platform serving stock trading and portfolio management",
        "Implemented responsive web design strategies for Portfolio, Widgets Overview, Market Scanner, Bond Scanner, and Quote Details pages, achieving 25% increase in user satisfaction metrics",
        "Integrated and maintained RESTful APIs for enterprise clients including HSBC, Commsec, and Albilabad, consistently meeting project deadlines and exceeding client expectations",
        "Developed high-performance RESTful APIs optimized for responsiveness and scalability"
      ]
    },
    {
      title: "Junior Software Developer",
      company: "Utkarsh",
      period: "January 2022 - October 2022",
      location: "Hyderabad, India",
      achievements: [
        "Developed comprehensive attendance management system for KMIT students using modern web technologies",
        "Applied Vue.js, Node.js, and SQL for frontend and backend development",
        "Implemented key features including automated attendance tracking, graphical attendance visualization, and statistical analysis",
        "Created efficient system for identifying students with below-threshold attendance percentages, significantly reducing manual tracking time"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="experience-title">Professional Experience</h2>
          <p className="text-muted-foreground" data-testid="experience-subtitle">My journey in software development</p>
        </div>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-card p-8 rounded-lg border border-border hover-lift" data-testid={`experience-item-${index}`}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-primary" data-testid={`experience-title-${index}`}>{exp.title}</h3>
                  <p className="text-xl text-foreground" data-testid={`experience-company-${index}`}>{exp.company}</p>
                </div>
                <div className="text-muted-foreground">
                  <span data-testid={`experience-period-${index}`}>{exp.period}</span>
                  <br />
                  <span data-testid={`experience-location-${index}`}>{exp.location}</span>
                </div>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                {exp.achievements.map((achievement, achIndex) => (
                  <li key={achIndex} className="flex items-start" data-testid={`experience-achievement-${index}-${achIndex}`}>
                    <i className="fas fa-chevron-right text-primary mt-1 mr-3 text-sm"></i>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
