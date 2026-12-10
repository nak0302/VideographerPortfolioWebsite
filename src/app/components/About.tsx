import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Users, Video, Zap } from 'lucide-react';

const stats = [
  { icon: Video, number: "150+", label: "Projects Completed" },
  { icon: Users, number: "80+", label: "Happy Clients" },
  { icon: Award, number: "12", label: "Awards Won" },
  { icon: Zap, number: "5", label: "Years Experience" }
];

const skills = [
  "Cinematic Storytelling",
  "Corporate Video Production",
  "Wedding Videography",
  "Documentary Filmmaking",
  "Commercial Advertising",
  "Music Video Direction",
  "Drone Cinematography",
  "Post-Production Editing"
];

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl mb-6">About the Artist</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm a passionate videographer dedicated to capturing life's most precious moments and transforming them into cinematic masterpieces. With over 5 years of experience in the industry, I specialize in creating emotionally resonant visual narratives.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              My approach combines technical expertise with artistic vision, ensuring every frame serves the story. Whether it's a corporate brand film, an intimate wedding, or a creative commercial project, I bring the same level of dedication and creativity to every production.
            </p>

            {/* Skills */}
            <div className="mb-8">
              <h3 className="text-xl mb-4">Specialties</h3>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
                alt="Professional videographer portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg">
              <div className="text-center">
                <div className="text-2xl mb-1">5+</div>
                <div className="text-sm">Years</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-border">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-muted rounded-lg mb-4">
                  <IconComponent size={24} className="text-primary" />
                </div>
                <div className="text-3xl mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}