import { Card } from '@/components/ui/card';
import { GraduationCap, Calendar } from 'lucide-react';

const education = [
  {
    degree: "Master's in Information Technology",
    institution: 'Hindusthan College of Arts & Science',
    status: 'Recently Completed',
    year: '2025',
    description: 'Advanced studies in IT with focus on design thinking and user experience methodologies.',
  },
  {
    degree: "Bachelor's in Computer Science",
    institution: 'SDNB vaishnav college for womens chennai',
    status: 'Completed',
    year: '2023',
    description: 'Foundation in computer science principles, programming, and human-computer interaction.',
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-24 md:py-32 bg-background/50 backdrop-blur-sm relative">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-transparent"></div>
      <div className="relative">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            Education
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Academic journey building my foundation
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-chart-2 to-primary"></div>

          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="md:w-1/2"></div>
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg shadow-primary/50"></div>
                
                <Card className="md:w-1/2 p-6 md:p-8 hover-elevate active-elevate-2 ml-16 md:ml-0 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-2 hover:border-primary/20">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <h3 className="text-xl md:text-2xl font-semibold text-foreground" data-testid={`text-degree-${index}`}>
                        {edu.degree}
                      </h3>
                      <p className="text-lg font-medium text-muted-foreground">
                        {edu.institution}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{edu.status} • {edu.year}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
