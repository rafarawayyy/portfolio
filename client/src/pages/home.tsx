import { useState, useEffect } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Code, 
  Globe, 
  Palette, 
  Settings, 
  Users,
  ExternalLink,
  CheckCircle,
  Menu,
  X
} from "lucide-react";
import profileImage from "@assets/ig_1756293883281.jpg";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleSmoothScroll = (e: Event) => {
      e.preventDefault();
      const target = e.target as HTMLAnchorElement;
      const href = target.getAttribute('href');
      if (href?.startsWith('#')) {
        const element = document.querySelector(href);
        if (element) {
          const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', handleSmoothScroll);
    });

    return () => {
      links.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  const projects = [
    {
      title: "Pacific Divers",
      description: "Professional diving services website showcasing underwater adventures and certification programs.",
      url: "https://pacificdivers-ph.com/",
      icon: Globe,
      gradient: "from-blue-500 to-blue-600"
    },
    {
      title: "Summit LRSD",
      description: "Educational summit platform for leadership and skill development programs.",
      url: "https://summitlrsd.com/",
      icon: Users,
      gradient: "from-green-500 to-green-600"
    },
    {
      title: "About Dr. Dan",
      description: "Professional medical practice website showcasing services and physician credentials.",
      url: "https://about-dr-dan.vercel.app/",
      icon: Users,
      gradient: "from-purple-500 to-purple-600"
    },
    {
      title: "Azucar Canela",
      description: "Development website for a culinary brand focused on authentic flavors and experiences.",
      url: "https://dev.azucarcanela.com/",
      icon: Globe,
      gradient: "from-orange-500 to-orange-600"
    }
  ];

  const skillCategories = [
    {
      title: "Programming",
      icon: Code,
      skills: ["Java", "Python", "MySQL", "SQLite"]
    },
    {
      title: "Web Development", 
      icon: Globe,
      skills: ["HTML", "CSS", "WordPress", "Replit"]
    },
    {
      title: "UI/UX & Design",
      icon: Palette,
      skills: ["Figma", "Motiff", "Photoshop", "Illustrator", "Canva"]
    },
    {
      title: "Development Tools",
      icon: Settings,
      skills: ["Git/GitHub", "VS Code"]
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: ["Problem-solving", "Collaboration", "Attention to Detail", "Adaptability"],
      span: "lg:col-span-2"
    }
  ];

  return (
    <div className="bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50" data-testid="navigation">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-foreground">
              Raphael Golez Fulgencio
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-muted-foreground hover:text-primary transition-colors duration-300" data-testid="link-about">About</a>
              <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors duration-300" data-testid="link-projects">Projects</a>
              <a href="#skills" className="text-muted-foreground hover:text-primary transition-colors duration-300" data-testid="link-skills">Skills</a>
              <a href="#education" className="text-muted-foreground hover:text-primary transition-colors duration-300" data-testid="link-education">Education</a>
              <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors duration-300" data-testid="link-contact">Contact</a>
            </div>
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-muted-foreground hover:text-primary"
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#about" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors duration-300" onClick={() => setIsMobileMenuOpen(false)}>About</a>
                <a href="#projects" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors duration-300" onClick={() => setIsMobileMenuOpen(false)}>Projects</a>
                <a href="#skills" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors duration-300" onClick={() => setIsMobileMenuOpen(false)}>Skills</a>
                <a href="#education" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors duration-300" onClick={() => setIsMobileMenuOpen(false)}>Education</a>
                <a href="#contact" className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors duration-300" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8" data-testid="hero-section">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="hero-title">
                Hi, I'm <span className="text-primary">Raphael</span>
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground mb-8 leading-relaxed" data-testid="hero-subtitle">
                IT/Technical Support professional with experience in freelance web development, office systems support, and graphic design.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2" data-testid="contact-phones">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>09452344012 | 09630636824</span>
                  </div>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground" data-testid="contact-email">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>fulgencioraphaelgolez@gmail.com</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground" data-testid="contact-location">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Iloilo City, Philippines</span>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="relative">
                <img 
                  src={profileImage} 
                  alt="Profile photo of Raphael Golez Fulgencio" 
                  className="w-80 h-80 object-cover rounded-full border-4 border-primary/20 shadow-xl"
                  data-testid="img-profile"
                />
                <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-full p-4">
                  <Code className="h-8 w-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-secondary/30" data-testid="about-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="about-title">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-lg p-8 shadow-lg">
              <p className="text-lg leading-relaxed text-muted-foreground" data-testid="about-text-1">
                IT/Technical Support professional with experience in freelance web development, office systems support, and graphic design. Currently advancing programming and project management skills to reenter the tech industry, with a passion for delivering practical and creative IT solutions.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mt-6" data-testid="about-text-2">
                I combine technical expertise with creative problem-solving to build efficient web applications and provide comprehensive IT support. My goal is to leverage my diverse skill set to contribute to innovative technology projects while continuing to grow as a developer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding" data-testid="projects-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="projects-title">Featured Projects</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore a selection of my recent web development projects showcasing various technologies and design approaches.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="bg-card rounded-lg overflow-hidden shadow-lg hover-lift border border-border" data-testid={`card-project-${index}`}>
                  <div className={`h-48 bg-gradient-to-r ${project.gradient} flex items-center justify-center`}>
                    <IconComponent className="h-16 w-16 text-white" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2" data-testid={`text-project-title-${index}`}>{project.title}</h3>
                    <p className="text-muted-foreground mb-4" data-testid={`text-project-description-${index}`}>{project.description}</p>
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors duration-300"
                      data-testid={`link-project-${index}`}
                    >
                      Visit Site
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-secondary/30" data-testid="skills-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="skills-title">Skills & Expertise</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div key={index} className={`bg-card p-6 rounded-lg shadow-lg border border-border ${category.span || ''}`} data-testid={`card-skill-category-${index}`}>
                  <div className="flex items-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold ml-4" data-testid={`text-skill-category-title-${index}`}>{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex} 
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                        data-testid={`text-skill-${index}-${skillIndex}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section-padding" data-testid="education-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="education-title">Education & Learning</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="space-y-8">
            {/* Education Items */}
            <div className="bg-card p-6 rounded-lg shadow-lg border border-border" data-testid="card-education-istu">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2" data-testid="text-education-degree">Bachelor of Science in Computer Science</h3>
                  <p className="text-primary font-medium" data-testid="text-education-institution">Iloilo Science and Technology University</p>
                </div>
                <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0 self-start" data-testid="text-education-years">2018 - 2022</span>
              </div>
              <ul className="text-muted-foreground space-y-2">
                <li className="flex items-start" data-testid="text-education-achievement-1">
                  <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Member, Google Developer Student Clubs (GDSC)
                </li>
                <li className="flex items-start" data-testid="text-education-achievement-2">
                  <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Technical and Vocational Education and Training (TVET-SEAMO) Exchange Program at Universitas Negeri Surabaya (UNESA)
                </li>
              </ul>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-lg border border-border" data-testid="card-education-seminary">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2" data-testid="text-seminary-program">General Academic Strand and Seminary Formation</h3>
                  <p className="text-primary font-medium" data-testid="text-seminary-institution">St. Vincent Ferrer Seminary</p>
                </div>
                <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0 self-start" data-testid="text-seminary-years">2016 - 2018</span>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-6 rounded-lg border border-primary/20" data-testid="card-certifications">
              <h3 className="text-xl font-semibold mb-6 text-center" data-testid="text-certifications-title">Certifications & Ongoing Learning</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card p-4 rounded-lg border border-border" data-testid="card-certification-tesda">
                  <h4 className="font-semibold text-primary mb-2" data-testid="text-tesda-title">Technical Education and Skills Development Authority (2025)</h4>
                  <p className="text-muted-foreground" data-testid="text-tesda-course">Microsoft Azure AI</p>
                </div>
                
                <div className="bg-card p-4 rounded-lg border border-border" data-testid="card-certification-up">
                  <h4 className="font-semibold text-primary mb-2" data-testid="text-up-title">University of the Philippines – Massive Open University Distance Learning (2025)</h4>
                  <div className="space-y-2 text-muted-foreground">
                    <p data-testid="text-up-course-1">• QA in Open Distance Learning</p>
                    <p data-testid="text-up-course-2">• Project Management</p>
                    <p data-testid="text-up-course-3">• AI Essentials: Theory and Practice</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-secondary/30" data-testid="contact-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="contact-title">Let's Connect</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="contact-subtitle">
              Ready to discuss opportunities or collaborate on projects? I'm always open to new challenges and connections.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-lg shadow-lg text-center border border-border hover-lift" data-testid="card-contact-phone">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p data-testid="text-phone-1">09452344012</p>
                <p data-testid="text-phone-2">09630636824</p>
              </div>
            </div>
            
            <div className="bg-card p-6 rounded-lg shadow-lg text-center border border-border hover-lift lg:col-span-2" data-testid="card-contact-email">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p data-testid="text-email-1">fulgencioraphaelgolez@gmail.com</p>
                <p data-testid="text-email-2">rafarawayfulgencio@gmail.com</p>
              </div>
            </div>
            
            <div className="bg-card p-6 rounded-lg shadow-lg text-center border border-border hover-lift" data-testid="card-contact-location">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-location">Iloilo City, Philippines</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8" data-testid="footer">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm" data-testid="text-footer">
              © 2024 Raphael Golez Fulgencio. Available for exciting opportunities and collaborations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
