import { Card } from '@/components/ui/card';
import { Palette, Users, Sparkles } from 'lucide-react';

const stats = [
  { icon: Palette, label: 'Designs Created', value: '50+' },
  { icon: Users, label: 'Years Learning', value: '2' },
  { icon: Sparkles, label: 'Creativity', value: 'Endless' },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-background/50 backdrop-blur-sm relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent"></div>
      <div className="relative">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Passionate about creating meaningful digital experiences
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-2 flex justify-center">
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-chart-2 rounded-full blur-lg opacity-50 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-chart-2 via-primary to-chart-2 rounded-full opacity-0 group-hover:opacity-30 animate-pulse"></div>

                {/* Updated Image Path */}
                <img
                  src="/meeraimage.png"
                  alt="Meera Arthi Sri"
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-background shadow-xl group-hover:scale-[1.02] group-hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-500"
                  data-testid="img-profile"
                />
              </div>
            </div>

            <div className="md:col-span-3 space-y-6">
              <p className="text-lg text-foreground leading-relaxed">
                Hello! I'm Meera Arthi Sri, a passionate UI/UX designer dedicated
                to creating beautiful, intuitive digital experiences. My journey
                in design is driven by a deep belief that great design should be
                both aesthetically pleasing and functionally excellent.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I approach every project with empathy for the user, attention to
                detail, and a commitment to pushing creative boundaries. From
                wireframes to polished interfaces, I craft experiences that
                resonate with users and achieve business goals.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4">
                {stats.map((stat) => (
                  <Card
                    key={stat.label}
                    className="p-6 text-center hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-2 hover:border-primary/20 group cursor-pointer"
                  >
                    <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                    <div
                      className="text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors"
                      data-testid={`text-stat-${stat.label
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
