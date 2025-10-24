// ContactSection.tsx
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { SiBehance, SiDribbble } from 'react-icons/si';
import emailjs from '@emailjs/browser';

const socialLinks = [
  { icon: Mail, label: 'Email', href: 'mailto:meeraarthisri4@gmail.com', color: 'text-primary' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/meera-arthi-sri-49a8b0276', color: 'text-[#0A66C2]' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/meeraarthisri', color: 'text-foreground' },
  { icon: SiBehance, label: 'Behance', href: 'https://www.behance.net/meeraarthisri', color: 'text-[#1769FF]' },
  { icon: SiDribbble, label: 'Dribbble', href: 'https://dribbble.com/meeraarthisri', color: 'text-[#EA4C89]' },
];

export default function ContactSection(): JSX.Element {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('Sending...');

    // Your EmailJS credentials
    const SERVICE_ID = 'service_399qwxq';
    const TEMPLATE_ID = '8wrmwsc';
    const PUBLIC_KEY = 'RfAzxEe5uqE9zLBkr';

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        PUBLIC_KEY
      )
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text);
          setStatus('✅ Message sent successfully!');
          setFormData({ name: '', email: '', message: '' });
          setIsSubmitting(false);
        },
        (error) => {
          console.error('FAILED...', error);
          setStatus('❌ Failed to send. Please try again.');
          setIsSubmitting(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-gradient-to-br from-card/20 to-background/50 backdrop-blur-sm relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,101,125,0.1),transparent_60%)]"></div>
      <div className="relative">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Let's Create Together
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have a project in mind? I'd love to hear from you and discuss how we can collaborate.
            </p>
          </div>

          <Card className="p-8 md:p-12 mb-12 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  disabled={isSubmitting}
                />
              </div>

              <Button type="submit" size="lg" className="w-full group" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            {status && (
              <p className="text-center mt-4 text-sm text-muted-foreground">{status}</p>
            )}
          </Card>

          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((link) => (
              <Button
                key={link.label}
                variant="outline"
                size="lg"
                asChild
                className="group"
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <link.icon
                    className={`h-5 w-5 ${link.color} group-hover:scale-110 transition-transform`}
                  />
                  <span className="ml-2">{link.label}</span>
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}