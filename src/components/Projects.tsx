import React, { useState, useEffect, useRef } from "react";
import { ExternalLink, Github, Code, Zap, Database, Globe } from "lucide-react";

export const Projects = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredProject, setHoveredProject] = useState(null);
  const sectionRef = useRef(null);

  // Track mouse position for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.project-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Forever E-commerce",
      description: "Full-stack clothing e-commerce web application using MongoDB, Node.js, and React with Tailwind CSS for responsive UI. Implemented secure and scalable backend with Express.js, integrated Razorpay and Stripe for dual payment gateway support.",
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS", "Razorpay", "Stripe"],
      liveLink: "https://forever-henna.vercel.app/",
      githubLink: "#",
      icon: <Globe className="w-6 h-6" />,
      gradient: "from-blue-500/20 to-purple-600/20"
    },
    {
      title: "LetUsNudge - Productivity Platform",
      description: "A productivity and task management platform designed to help users stay focused and achieve their goals with smart nudges and reminders.",
      technologies: ["React.js", "TypeScript", "Node.js", "PostgreSQL", "Express.js", "JWT"],
      liveLink: "https://letusnudge.com/",
      githubLink: "#",
      icon: <Zap className="w-6 h-6" />,
      gradient: "from-green-500/20 to-teal-600/20"
    },
    {
      title: "QuickChat - Realtime Chat App",
      description: "Fully-featured chat application using the MERN stack with hybrid CSS and Tailwind CSS for sleek responsive UI design. Implemented real-time messaging via Socket.IO, secure authentication using JWT and bcrypt hashing.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO", "JWT", "WebRTC"],
      liveLink: "#",
      githubLink: "#",
      icon: <Database className="w-6 h-6" />,
      gradient: "from-orange-500/20 to-red-600/20"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite'
        }} />
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-500/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <section ref={sectionRef} className="py-20 relative z-10">
        {/* Dynamic cursor follower */}
        <div 
          className="fixed w-96 h-96 pointer-events-none opacity-30 transition-all duration-1000 ease-out z-0"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            transform: `scale(${hoveredProject !== null ? 1.5 : 1})`
          }}
        />

        <div className="container mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
              <Code className="w-5 h-5 text-blue-400 animate-pulse" />
              <span className="text-blue-300 font-medium tracking-wider uppercase text-sm">Portfolio</span>
            </div>
            
            <h2 className="text-6xl md:text-7xl font-black mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                Featured
              </span>
              <br />
              <span className="text-white drop-shadow-2xl">Projects</span>
            </h2>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
              Cutting-edge full-stack applications built with modern technologies,
              <br className="hidden md:block" />
              featuring <span className="text-blue-400 font-medium">robust backends</span> and <span className="text-purple-400 font-medium">intuitive interfaces</span>
            </p>

            {/* Tech stack animation */}
            <div className="mt-12 flex flex-wrap justify-center gap-4 opacity-60">
              {["React.js", "Node.js", "MongoDB", "JavaScript", "Express.js"].map((tech, i) => (
                <div
                  key={tech}
                  className="px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700/50 text-sm font-mono text-gray-300 animate-float-delay"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`project-card group relative p-8 rounded-3xl border border-gray-800/50 backdrop-blur-xl
                           bg-gradient-to-br ${project.gradient} hover:border-blue-500/50
                           shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 
                           hover:scale-[1.02] hover:-translate-y-2 h-full flex flex-col
                           opacity-0 translate-y-20`}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                
                {/* Card content */}
                <div className="relative z-10 flex-1 flex flex-col">
                  {/* Header with icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                      {project.icon}
                    </div>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>
                  </div>

                  {/* Project title */}
                  <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 mb-8 leading-relaxed flex-1 group-hover:text-gray-300 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-mono rounded-full bg-gray-800/80 border border-gray-700/50 text-gray-300 hover:border-blue-500/50 hover:text-blue-300 hover:bg-blue-500/10 transition-all duration-300 cursor-default animate-slide-in"
                        style={{ animationDelay: `${techIndex * 0.1}s` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-4 pt-6 border-t border-gray-800/50">
                    <button
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed group/btn"
                      onClick={() => project.liveLink !== "#" && window.open(project.liveLink, '_blank')}
                      disabled={project.liveLink === "#"}
                    >
                      <ExternalLink className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span className="font-mono text-sm">Launch</span>
                    </button>
                    <button
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed group/btn"
                      onClick={() => project.githubLink !== "#" && window.open(project.githubLink, '_blank')}
                      disabled={project.githubLink === "#"}
                    >
                      <Github className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span className="font-mono text-sm">Code</span>
                    </button>
                  </div>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent via-blue-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="text-center mt-20">
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 backdrop-blur-sm hover:scale-105 transition-transform duration-300 cursor-pointer">
              <Code className="w-5 h-5 text-blue-400" />
              <span className="text-white font-medium">View More Projects on GitHub</span>
              <ExternalLink className="w-4 h-4 text-blue-400" />
            </div>
          </div>
        </div>
      </section>

      <style >{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delay {
          animation: float-delay 3s ease-in-out infinite;
        }
        
        .animate-slide-in {
          animation: slide-in 0.6s ease-out forwards;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 4s ease-in-out infinite;
        }
        
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .project-card {
          transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
      `}</style>
    </div>
  );
}