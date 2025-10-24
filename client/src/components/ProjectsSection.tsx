import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import companyWebsite from '@assets/generated_images/Company_website_design_mockup_9dade927.png';
import portfolioWebsite from '@assets/generated_images/Portfolio_website_design_showcase_45b171b0.png';
import coffeeApp from '@assets/generated_images/Coffee_app_mobile_design_a3e09af3.png';
import honeybeeWebpage from '@assets/generated_images/Honeybee_themed_webpage_design_7cb366e8.png';
import travelWebsite from '@assets/generated_images/Travel_website_UI_concept_2bfc695e.png';

const projects = [
  {
    title: 'Company Website Design',
    description: 'Professional corporate website design with modern UI, focusing on business goals and user engagement.',
    image: companyWebsite,
    tags: ['Figma', 'Web Design', 'Corporate'],
    type: 'Website Design',
    link: 'https://www.behance.net/gallery/237116685/E-commerce-clothing-website/modules/1363758641', // 🔗 Replace with your Behance project link
  },
  {
    title: 'Portfolio Project',
    description: 'Creative portfolio design showcasing a clean, modern interface with smooth animations and intuitive navigation.',
    image: portfolioWebsite,
    tags: ['Figma', 'UI/UX', 'Portfolio'],
    type: 'Web Design',
    link: 'https://www.behance.net/your-portfolio-project', // 🔗 Replace with your Behance project link
  },
  {
    title: 'Coffee App Design',
    description: 'Mobile app UI for a coffee ordering platform with warm aesthetics and seamless user experience.',
    image: coffeeApp,
    tags: ['Mobile Design', 'App UI', 'E-commerce'],
    type: 'Mobile App',
    link: 'https://www.behance.net/gallery/237109425/Coffee-Application/modules/1363717639', // 🔗 Replace with your Behance project link
  },
  {
    title: 'Honeybee-Themed Webpage',
    description: 'Beautiful nature-inspired web design using Figma, featuring organic shapes and golden color palette.',
    image: honeybeeWebpage,
    tags: ['Figma', 'Creative Design', 'Nature'],
    type: 'Figma Concept',
    link: 'https://www.behance.net/your-honeybee-webpage', // 🔗 Replace with your Behance project link
  },
  {
    title: 'Travel Website UI Design',
    description: 'Comprehensive travel booking platform design with stunning imagery and intuitive booking flow.',
    image: travelWebsite,
    tags: ['Figma', 'Travel', 'UI Design'],
    type: 'Figma Concept',
    link: 'https://www.behance.net/gallery/237119209/landing-page-for-tourist/modules/1363772375', // 🔗 Replace with your Behance project link
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-background/50 backdrop-blur-sm relative">
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-card/30 to-transparent"></div>
      <div className="relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A showcase of my design work and creative explorations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:-translate-y-2 border-2 hover:border-primary/30"
                data-testid={`card-project-${index}`}
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-2"
                    data-testid={`img-project-${index}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Badge variant="secondary" className="text-xs">
                      {project.type}
                    </Badge>
                    <h3
                      className="text-xl md:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors"
                      data-testid={`text-project-title-${index}`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full group/btn"
                    onClick={() => window.open(project.link, '_blank')} // ✅ Opens Behance project
                    data-testid={`button-view-project-${index}`}
                  >
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
