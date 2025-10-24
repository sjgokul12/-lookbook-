import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, MapPin } from 'lucide-react';

const technologies = ['Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'User Research', 'UI Design'];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-card/20 backdrop-blur-sm relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(245,158,11,0.08),transparent_60%)]"></div>
      <div className="relative">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            Experience
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional journey and achievements
          </p>
        </div>

        <Card className="p-8 md:p-12 hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/20">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="p-4 bg-primary/10 rounded-lg inline-block mb-4">
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-2" data-testid="text-job-title">
                UI/UX Designer
              </h3>
              <p className="text-xl font-medium text-primary mb-2">Aviontive LLP</p>
              <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <MapPin className="h-4 w-4" />
                <span>Internship</span>
              </div>
            </div>

            <div className="md:w-2/3 space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Gained hands-on experience in designing user-centered digital products during my internship at Aviontive LLP. Collaborated with cross-functional teams to deliver innovative design solutions.
              </p>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Key Responsibilities:</h4>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Created wireframes, mockups, and interactive prototypes for web and mobile applications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Conducted user research and usability testing to inform design decisions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Collaborated with developers to ensure design implementation accuracy</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Maintained design systems and component libraries for consistency</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-sm" data-testid={`badge-tech-${tech.toLowerCase()}`}>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
      </div>
    </section>
  );
}
