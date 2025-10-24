import { Card } from '@/components/ui/card';
import { SiFigma, SiAdobexd, SiAdobeillustrator, SiAdobephotoshop, SiSketch } from 'react-icons/si';
import { Code2, Palette, Smartphone, Monitor } from 'lucide-react';

const skills = [
  { icon: SiFigma, name: 'Figma', color: 'text-[#F24E1E]' },
  { icon: SiAdobexd, name: 'Adobe XD', color: 'text-[#FF61F6]' },
  { icon: SiSketch, name: 'Sketch', color: 'text-[#F7B500]' },
  { icon: SiAdobeillustrator, name: 'Illustrator', color: 'text-[#FF9A00]' },
  { icon: SiAdobephotoshop, name: 'Photoshop', color: 'text-[#31A8FF]' },
  { icon: Code2, name: 'HTML/CSS', color: 'text-primary' },
  { icon: Palette, name: 'UI Design', color: 'text-chart-2' },
  { icon: Smartphone, name: 'Mobile Design', color: 'text-primary' },
  { icon: Monitor, name: 'Web Design', color: 'text-chart-2' },
  { icon: Monitor, name: 'Javascript', color: 'text-chart-2' },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-card/20 backdrop-blur-sm relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,101,125,0.08),transparent_70%)]"></div>
      <div className="relative">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tools and technologies I use to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <Card
              key={skill.name}
              className="p-8 text-center hover-elevate active-elevate-2 transition-all duration-300 group cursor-pointer hover:shadow-lg hover:-translate-y-1 border-2 hover:border-primary/20"
              data-testid={`card-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <skill.icon className={`h-12 w-12 mx-auto mb-4 ${skill.color} group-hover:scale-125 group-hover:rotate-6 transition-all duration-300`} />
              <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">{skill.name}</h3>
            </Card>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
