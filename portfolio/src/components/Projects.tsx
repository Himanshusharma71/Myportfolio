import React, { useState } from 'react';
import { ExternalLink, Github, Filter, X } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    id: 1,
    title: 'SmartBhartiya Hotel Management',
    description: 'Complete hotel management system where users can add, visit, rate, edit & delete hotels.',
    longDescription: 'SmartBhartiya is a full-stack hotel management platform built with the MERN stack. Users can add new hotels, browse existing hotels, provide ratings, and perform edit or delete operations. The system also features user authentication, responsive design, and seamless backend integration for managing hotel data efficiently.',
  image: '../public/SmartbhartiyaHotel.png', // replace with your screenshot if available
  technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JavaScript'],
  category: 'Full Stack',
  featured: true,
  liveUrl: 'https://checkinchoice-ln6h.onrender.com/listings', // replace with actual live URL
  githubUrl: 'https://github.com/himanshu-smartbhartiya', // replace with your repo
  features: [
    'Add, Edit & Delete Hotels',
    'User Ratings and Reviews',
    'Responsive Design for All Devices',
    'Authentication & Authorization',
    'Backend Management with MongoDB'
  ],
  challenges: 'Implementing smooth CRUD operations with real-time updates and proper user authentication flow.',
  results: 'Enhanced hotel management efficiency, user-friendly interface for visitors, and easy data handling for admins.'
},
{
id: 2,
title: 'Animated Portfolio Website',
description: 'A modern and interactive portfolio showcasing my projects, skills, and achievements with smooth animations.',
longDescription: 'This animated portfolio is built using React and Tailwind CSS to highlight my work in an engaging way. It features smooth animations, a clean UI, and responsive design to provide the best experience across all devices. The portfolio includes sections for my projects, skills, certifications, and contact details, making it a complete showcase of my journey as a developer.',
image: '../public/portfolio_01.png', 
technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
category: 'Frontend',
featured: true,
liveUrl: 'https://animated-cuchufli-a8cdcb.netlify.app/',
githubUrl: 'https://github.com', // apna actual repo link yahan dal dena
features: ['Responsive Design', 'Smooth Animations', 'Project Showcase', 'Skill Highlights', 'Interactive UI'],
challenges: 'Creating smooth animations and ensuring responsive design across all devices.',
results: 'Successfully built a professional and engaging portfolio to showcase my work and attract opportunities.'
}
,
{
  id: 3,
  title: 'TaskInbox',
  description: 'Lightweight task manager to create, update, copy, and delete tasks with persistent storage.',
  longDescription: 'TaskInbox is a modern, lightweight task management app that allows users to effortlessly manage their tasks. It leverages localStorage for persistent data handling, ensuring that your tasks remain safe even after a refresh. Built with React, Redux Toolkit, and React Router DOM, it provides smooth state management, clean UI with Lucide React icons, and notifications using React Hot Toast.',
  image: '../public/Taskin.png',
  technologies: ['React', 'Redux Toolkit', 'React Router DOM', 'Lucide React', 'React Hot Toast', 'LocalStorage'],
  category: 'Frontend',
  featured: true,
  liveUrl: 'https://taskinbox.netlify.app',
  githubUrl: 'https://github.com/Himanshusharma71/indusrty', // yahan aap apna actual repo link dal dena
  features: ['Create, Update, Copy, Delete Tasks', 'LocalStorage Persistence', 'Smooth Navigation', 'Clean UI with Icons', 'Real-time Notifications'],
  challenges: 'Ensuring seamless task persistence and smooth state management using Redux Toolkit and localStorage.',
  results: 'Improved personal productivity and hands-on experience with React ecosystem, state management, and data persistence.'
}
,
{
  id: 4,
  title: 'Realtime Object Detection with Audio Feedback',
  description: 'An assistive AI system that detects objects in real-time and provides voice-based feedback for visually challenged users.',
  longDescription: 'This project is designed as a walking aid for visually challenged individuals. It integrates machine learning models for real-time object detection and uses voice output to announce detected objects. Additionally, proximity sensors are included to trigger beep sounds when a person is within 15 inches of an obstacle. The system is built with Python, YOLO for object detection, and integrates electronic sensors for enhanced safety.',
  image: '../public/realTimeobj.png',
  technologies: ['Python', 'YOLOv8','pytts', 'OpenCV', 'TensorFlow', 'Arduino', 'Sensors'],
  category: 'AI/ML',
  featured: true,
  liveUrl: 'https://example.com', // demo ya video link daal sakte ho
  githubUrl: 'https://github.com', // apna repo link daalna
  features: ['Realtime Object Detection', 'Voice Feedback', 'Proximity Alerts', 'AI/ML Integration'],
  challenges: 'Optimizing object detection accuracy in real-time and integrating audio feedback with minimal latency.',
  results: 'Developed a working prototype that improves navigation and safety for visually challenged individuals.'
}
,{
  id: 5,
  title: 'AI Chatbot Assistant (In-process)',
  description: 'An AI-powered chatbot for real-time conversations, designed to assist users with queries and tasks.',
  longDescription: 'The AI Chatbot is an upcoming project focused on creating an intelligent conversational assistant. It will be capable of answering user queries, providing task guidance, and integrating with applications for better productivity. Planned features include natural language understanding, context-aware conversations, and integration with APIs for real-world usage. The project will leverage NLP models and React for frontend integration.',
  image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=600&h=400&fit=crop',
  technologies: ['React', 'Node.js', 'Express', 'Python', 'NLP Models', 'TensorFlow'],
  category: 'AI/ML',
  featured: false,
  liveUrl: '', // abhi upcoming hai isliye empty rakhte hai
  githubUrl: '', // jab repo ban jaaye to add kar lena
  features: ['Conversational AI', 'Context Awareness', 'API Integration', 'User-friendly UI'],
  challenges: 'Implementing context-aware conversations and integrating NLP models for accurate responses.',
  results: 'Expected to provide an interactive AI assistant that improves user engagement and productivity.'
}
,
  {
  id: 6,
  title: 'Babycare (In-process)',
  description: 'A platform dedicated to baby care products and services.',
  longDescription: 'Babycare is an intuitive web application designed to help parents explore, manage, and purchase baby care products with ease. It features a user-friendly interface, secure checkout, and helpful resources for new parents.',
  image: '../public/babycare.png', 
  technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
  category: 'Full Stack',
  featured: true,
  liveUrl: 'https://example.com/babycare',
  githubUrl: 'https://github.com/yourusername/babycare',
  features: ['Product Browsing', 'Secure Checkout', 'User Accounts', 'Wishlist & Cart'],
  challenges: 'Ensuring smooth UI/UX while handling large product data and maintaining secure transactions.',
  results: 'Improved shopping experience for parents with faster checkout and personalized recommendations.'
}
];

const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI/ML'];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work in web development and artificial intelligence
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full transition-all duration-200 ${
                selectedCategory === category
                  ? 'gradient-primary text-white border-0 scale-105'
                  : 'bg-white/10 backdrop-blur-md border-primary/20 hover:bg-primary/10'
              }`}
            >
              <Filter className="mr-2 h-3 w-3" />
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="glass-card overflow-hidden hover:scale-105 transition-all duration-300 group">
              <div className="relative">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                {project.featured && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-primary/90 text-white border-0">
                      Featured
                    </Badge>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                  <Button size="sm" variant="secondary" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button size="sm" variant="secondary" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {project.category}
                  </Badge>
                  <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full bg-white/10 backdrop-blur-md border-primary/20 hover:bg-primary/10"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl h-full glass-card border-0 overflow-auto scrollbar-hide">
                    {selectedProject && (
                      <div className="space-y-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h2 className="text-2xl font-bold mb-2">{selectedProject.title}</h2>
                            <Badge variant="secondary">{selectedProject.category}</Badge>
                          </div>
                        </div>

                        <ImageWithFallback
                          src={selectedProject.image}
                          alt={selectedProject.title}
                          className="w-full h-64 object-cover rounded-lg"
                        />

                        <div className="space-y-4">
                          <div>
                            <h3 className="font-semibold mb-2">Overview</h3>
                            <p className="text-white leading-relaxed">
                              {selectedProject.longDescription}
                            </p>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-2">Key Features</h3>
                            <div className="grid grid-cols-2 gap-2">
                              {selectedProject.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center space-x-2 text-sm">
                                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                                  <span>{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-2">Technologies</h3>
                            <div className="flex flex-wrap gap-2">
                              {selectedProject.technologies.map((tech) => (
                                <Badge key={tech} variant="outline" className="text-xs">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-2">Challenge</h3>
                            <p className="text-white text-sm leading-relaxed">
                              {selectedProject.challenges}
                            </p>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-2">Results</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {selectedProject.results}
                            </p>
                          </div>

                          <div className="flex space-x-2 pt-4">
                            <Button asChild className="gradient-primary text-white border-0">
                              <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                Live Demo
                              </a>
                            </Button>
                            <Button variant="outline" asChild className="bg-white/10 backdrop-blur-md border-primary/20">
                              <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                                <Github className="mr-2 h-4 w-4" />
                                Source Code
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}