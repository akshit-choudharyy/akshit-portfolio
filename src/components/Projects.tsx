import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Projects = () => {
  const projects = [
    {
      title: "Forever E-commerce",
      description: "Full-stack clothing e-commerce web application using MongoDB, Node.js, and React with Tailwind CSS for responsive UI. Implemented secure and scalable backend with Express.js, integrated Razorpay and Stripe for dual payment gateway support.",
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS", "Razorpay", "Stripe"],
      liveLink: "https://forever-henna.vercel.app/",
      githubLink: "#"
    },
    {
      title: "LetUsNudge - Productivity Platform",
      description: "A productivity and task management platform designed to help users stay focused and achieve their goals with smart nudges and reminders.",
      technologies: ["React.js", "TypeScript", "Node.js", "PostgreSQL", "Express.js", "JWT"],
      liveLink: "https://letusnudge.com/",
      githubLink: "#"
    },
    {
      title: "QuickChat - Realtime Chat App",
      description: "Fully-featured chat application using the MERN stack with hybrid CSS and Tailwind CSS for sleek responsive UI design. Implemented real-time messaging via Socket.IO, secure authentication using JWT and bcrypt hashing.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO", "JWT", "WebRTC"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "LetsUnique.com Platform",
      description: "Full-stack web platform that revolutionizes the dining experience through intelligent table management using Node.js, Express.js, and MongoDB. Integrated Twilio and Vonage APIs for OTP-based mobile verifications.",
      technologies: ["Node.js", "Express.js", "MongoDB", "React.js", "Twilio API", "Vonage API"],
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of full-stack applications built with modern technologies, 
            featuring robust backends and intuitive user interfaces.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl border border-primary/20 gradient-secondary shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105 h-full flex flex-col"
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4 text-gradient">{project.title}</h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-accent/50 border border-primary/20 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-4 pt-4 border-t border-primary/10">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-primary/50 hover:bg-primary/10"
                  onClick={() => window.open(project.liveLink, '_blank')}
                  disabled={project.liveLink === "#"}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-primary/50 hover:bg-primary/10"
                  onClick={() => window.open(project.githubLink, '_blank')}
                  disabled={project.githubLink === "#"}
                >
                  <Github className="mr-2 h-4 w-4" />
                  Code
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};