import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
{
title: "E-Commerce Platform",
description:
"A full-stack e-commerce application featuring product management, shopping cart functionality, user authentication, order management, and responsive design.",
image: "/projects/ecommerce.png",
tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
link: "https://e-commerce-job.vercel.app/",
github: "https://github.com/iyob2112/CodeAlpha_EcommerceStore.git",
},
{
title: "Inventory Management System",
description:
"A web-based inventory management solution for tracking products, stock levels, sales records, and business operations efficiently.",
image: "/projects/ims.png",
tags: ["React", "Express.js", "MongoDB", "REST API"],
link: "https://ims-ruddy.vercel.app/dashboard",
github: "https://github.com/iyob2112/IMS.git",
},
{
title: "Restaurant Management System",
description:
"A complete restaurant management platform for handling orders, menu items, customer records, and daily business operations.",
image: "/projects/restaurant.png",
tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
link: "https://restaurant-job.vercel.app/",
github: "https://github.com/iyob2112/Restaurant-JOB.git",
},
{
title: "Find Your Job Mobile App",
description:
"A Flutter-based mobile application that connects job seekers with employers through job listings, search filters, and application tracking.",
image: "/projects/find-job.png",
tags: ["Flutter", "Firebase", "Dart"],
link: "#",
github: "#",
},
{
title: "Car Zoon Mobile App",
description:
"A car marketplace application that allows users to browse, search, save, and post vehicle listings with detailed information and images.",
image: "/projects/carzoon.png",
tags: ["Flutter", "Firebase", "Provider"],
link: "#",
github: "https://github.com/iyob2112/carzone_mobile.git",
},
{
  title: "Sofi Creative & Digital Marketing Website",
  description:
    "A modern, responsive digital marketing agency website featuring service pages, portfolio showcase, contact forms, smooth animations, and SEO-friendly design. Built to provide a professional online presence and enhance user engagement.",
  image: "/projects/Sofi-portfolio.png", // Update with your screenshot/image
  tags: ["React", "Tailwind CSS", "Vercel"],
  link: "https://sofi-creative-and-digital-marketing.vercel.app/",
  github: "https://github.com/iyob2112/sofi-portfolio.git", // Replace with your GitHub repository if it's public
},
];


export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div
       onClick={() => window.open("https://github.com/iyob2112", "_blank")}
        className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
