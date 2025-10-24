import { ArrowDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Temple3D from './Temple3D';
import resumePdf from "@assets/Meera's Resume_1761145070672.pdf";

export default function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-card/90 to-background/95"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(245,101,125,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(245,158,11,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,rgba(245,101,125,0.05)_50%,transparent_100%)]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Section */}
          <div className="text-center lg:text-left space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000">
                Meera Arthi Sri
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-light animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100">
                UI/UX Designer & Creative Thinker
              </p>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                Crafting beautiful, user-centered digital experiences that blend creativity with functionality.
              </p>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              <Button
                size="lg"
                onClick={scrollToProjects}
                className="group"
                data-testid="button-view-work"
              >
                View My Work
                <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="group"
                data-testid="button-download-resume"
              >
                <a href={resumePdf} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Download Resume
                </a>
              </Button>

              <Button
                size="lg"
                variant="ghost"
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </Button>
            </div>
          </div>
          
          {/* Right Section */}
          <div className="relative h-[400px] lg:h-[500px] flex items-center justify-center order-1 lg:order-2 animate-in fade-in zoom-in duration-1000 delay-500">
            <div className="absolute inset-0 opacity-20">
              <Temple3D />
            </div>
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary to-chart-2 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-chart-2 to-primary rounded-3xl opacity-0 group-hover:opacity-20 animate-pulse"></div>

              {/* Updated to use image from public folder */}
              <img
                src="/meeraimage.png"
                alt="Meera Arthi Sri"
                className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl object-cover border-4 border-background shadow-2xl group-hover:scale-[1.02] group-hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-500"
                data-testid="img-hero-profile"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll-down icon */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
}
