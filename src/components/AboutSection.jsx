import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - About Text */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Passionate Java Developer</h3>

            <p className="text-muted-foreground">
              I have <span className="font-semibold text-primary">3 years of professional experience</span> building scalable and high-performance backend systems using <span className="font-semibold text-primary">Java and Spring Boot</span>. My work focuses on creating robust, maintainable, and efficient solutions to complex business problems.
            </p>

            <p className="text-muted-foreground">
              I enjoy optimizing system performance, designing clean architectures, and collaborating with teams to deliver reliable software. Continuous learning and keeping up with modern best practices in backend development is what drives me.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="/DIKSHITA_PUSAM_JAVA_DEVELOPER_3YOE.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Side - Skills */}
          <div className="grid grid-cols-1 gap-6">
            {/* Skill 1 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Backend Development</h4>
                  <p className="text-muted-foreground">
                    Expert in Java, Spring Boot, REST APIs, and database-driven applications, delivering high-performance and scalable backend systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Skill 2 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">System Design & Architecture</h4>
                  <p className="text-muted-foreground">
                    Designing scalable, maintainable, and robust architectures for enterprise-grade backend applications.
                  </p>
                </div>
              </div>
            </div>

            {/* Skill 3 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Agile Practices & Collaboration</h4>
                  <p className="text-muted-foreground">
                    Experienced in working in agile teams, participating in sprint planning, code reviews, and delivering high-quality software collaboratively.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
