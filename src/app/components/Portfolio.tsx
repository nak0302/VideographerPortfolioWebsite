import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Play, RefreshCw, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface ProjectProps {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  tags: string[];
}

// Fallback projects to show if server is unavailable
const fallbackProjects: ProjectProps[] = [
  {
    id: "fallback-1",
    title: "Corporate Brand Film",
    category: "Commercial",
    description: "A sophisticated brand story that showcases innovation and company values through dynamic cinematography.",
    thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop",
    tags: ["Corporate", "Branding", "4K"]
  },
  {
    id: "fallback-2",
    title: "Wedding Highlight Reel",
    category: "Wedding",
    description: "Romantic storytelling captured in golden hour light, preserving precious moments for a lifetime.",
    thumbnail: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&h=600&fit=crop",
    tags: ["Wedding", "Cinematic", "Emotional"]
  },
  {
    id: "fallback-3",
    title: "Music Video Production",
    category: "Music",
    description: "High-energy visual narrative synchronized with rhythm, featuring creative lighting and dynamic camera movements.",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
    tags: ["Music", "Creative", "Performance"]
  },
  {
    id: "fallback-4",
    title: "Product Showcase",
    category: "Commercial",
    description: "Elegant product presentation with macro cinematography and sophisticated lighting design.",
    thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
    tags: ["Product", "Commercial", "Macro"]
  },
  {
    id: "fallback-5",
    title: "Documentary Feature",
    category: "Documentary",
    description: "Authentic storytelling capturing real human experiences with intimate cinematography and natural lighting.",
    thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
    tags: ["Documentary", "Real Stories", "Authentic"]
  },
  {
    id: "fallback-6",
    title: "Fashion Film",
    category: "Fashion",
    description: "Stylized visual narrative showcasing fashion through artistic camera work and dramatic composition.",
    thumbnail: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=600&fit=crop",
    tags: ["Fashion", "Artistic", "Style"]
  }
];

function ProjectCard({ project }: { project: ProjectProps }) {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <ImageWithFallback
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/90 rounded-full p-3">
            <Play className="text-black" size={24} />
          </div>
        </div>
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-white/90 text-black">
            {project.category}
          </Badge>
        </div>
      </div>
      <div>
        <h3 className="text-xl mb-2">{project.title}</h3>
        <p className="text-muted-foreground mb-3 leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState<ProjectProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const [serverInitialized, setServerInitialized] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('Fetching projects from server...');

      // Initialize sample data only when the store is empty.
      if (!serverInitialized) {
        try {
          console.log('Initializing sample data if needed...');
          const initResponse = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-6aae87c3/init`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`,
              'Content-Type': 'application/json',
            },
          });
          
          if (initResponse.ok) {
            const initData = await initResponse.json();
            console.log('Init response:', initData);
            setServerInitialized(true);
          }
        } catch (initError) {
          console.warn('Init request failed:', initError);
        }
      }

      // Fetch projects
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-6aae87c3/projects`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      console.log('Projects fetch response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Server error response:', errorText);
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log('Fetched projects data:', data);

      if (data.success && data.projects && data.projects.length > 0) {
        // Validate project data
        const validProjects = data.projects.filter((project: any) => 
          project && project.title && project.category && project.description && project.thumbnail
        );
        
        if (validProjects.length > 0) {
          setProjects(validProjects);
          setUsingFallback(false);
          console.log('Using server projects:', validProjects.length);
        } else {
          console.warn('No valid projects from server, using fallback');
          setProjects(fallbackProjects);
          setUsingFallback(true);
        }
      } else {
        console.warn('No projects from server, using fallback');
        setProjects(fallbackProjects);
        setUsingFallback(true);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError(err instanceof Error ? err.message : 'Failed to load projects');
      setProjects(fallbackProjects);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="portfolio" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6">Selected Works</h2>
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <p className="text-xl text-muted-foreground">Loading portfolio...</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted h-64 rounded-lg mb-4"></div>
                <div className="bg-muted h-6 rounded mb-2"></div>
                <div className="bg-muted h-4 rounded mb-3"></div>
                <div className="flex gap-2">
                  <div className="bg-muted h-6 w-16 rounded"></div>
                  <div className="bg-muted h-6 w-20 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6">Selected Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A curated collection of visual stories spanning commercial, wedding, and artistic projects, each crafted with meticulous attention to detail.
          </p>
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <AlertCircle className="text-red-600" size={20} />
                <p className="text-sm text-red-800 font-medium">Server Connection Issue</p>
              </div>
              <p className="text-sm text-red-700 mb-3">
                {error}. Showing sample portfolio instead.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchProjects}
                className="border-red-300 text-red-700 hover:bg-red-50"
              >
                <RefreshCw size={16} className="mr-2" />
                Try Again
              </Button>
            </div>
          )}
          
          {usingFallback && !error && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg max-w-2xl mx-auto">
              <p className="text-sm text-blue-800">
                📋 Showing sample portfolio. Visit <strong>?admin=true</strong> to manage projects.
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {projects.length === 0 && !loading && (
          <div className="text-center text-muted-foreground py-12">
            <p className="mb-4">No projects found.</p>
            <Button onClick={fetchProjects} variant="outline">
              <RefreshCw size={16} className="mr-2" />
              Reload Projects
            </Button>
          </div>
        )}

        <div className="text-center mt-12">
          <button 
            onClick={fetchProjects}
            className="text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center mx-auto"
          >
            <RefreshCw size={16} className="mr-2" />
            Refresh Projects →
          </button>
        </div>
      </div>
    </section>
  );
}
