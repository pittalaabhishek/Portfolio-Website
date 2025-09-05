export default function Education() {
  return (
    <section id="education" className="py-20 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="education-title">Education & Achievements</h2>
          <p className="text-muted-foreground" data-testid="education-subtitle">Academic background and notable accomplishments</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-card p-8 rounded-lg border border-border hover-lift" data-testid="education-card">
            <div className="flex items-center mb-4">
              <i className="fas fa-graduation-cap text-primary text-2xl mr-3"></i>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <div className="space-y-6">
              <div data-testid="education-btech">
                <h4 className="font-semibold text-foreground">Bachelor of Technology in Information Technology</h4>
                <p className="text-muted-foreground">Keshav Memorial Institute of Technology, Hyderabad</p>
                <p className="text-sm text-muted-foreground">August 2019 - July 2023 | CGPA: 7.95/10.0</p>
              </div>
              <div data-testid="education-intermediate">
                <h4 className="font-semibold text-foreground">Intermediate Education (MPC)</h4>
                <p className="text-muted-foreground">Sri Chaitanya Junior Kalasala, Hyderabad</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border hover-lift" data-testid="achievements-card">
            <div className="flex items-center mb-4">
              <i className="fas fa-trophy text-secondary text-2xl mr-3"></i>
              <h3 className="text-xl font-semibold">Coding Achievements</h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between" data-testid="achievement-leetcode">
                <div>
                  <h4 className="font-semibold text-foreground">LeetCode</h4>
                  <p className="text-muted-foreground">600+ Problems Solved</p>
                </div>
                <a href="https://leetcode.com/u/Levi_Ackerman_/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80">
                  <i className="fas fa-external-link-alt"></i>
                </a>
              </div>
              <div className="flex items-center justify-between" data-testid="achievement-codeforces">
                <div>
                  <h4 className="font-semibold text-foreground">Codeforces</h4>
                  <p className="text-muted-foreground">200+ Problems Solved</p>
                </div>
                <a href="https://codeforces.com/profile/pittalaabhishek" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80">
                  <i className="fas fa-external-link-alt"></i>
                </a>
              </div>
              <div data-testid="achievement-leadership">
                <h4 className="font-semibold text-foreground">Leadership</h4>
                <p className="text-muted-foreground">Manager, Organizing Committee - KMIT</p>
                <p className="text-sm text-muted-foreground">June 2022 - March 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
