import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building complete web and mobile applications using modern technologies.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description:
      "Creating efficient solutions for real-world business challenges.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Working effectively with teams and clients to deliver quality products.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Always learning new technologies and improving development skills.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Turning ideas into
              <span className="font-serif italic font-normal text-white">
                {" "}
                digital solutions.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm Eyob Mulusew, a passionate Full-Stack Developer with experience
                building modern web and mobile applications. I enjoy solving
                complex problems and transforming ideas into real-world digital
                products.
              </p>

              <p>
                My primary technologies include React, Next.js, Flutter,
                Node.js, MongoDB, Firebase, JavaScript, and Tailwind CSS. I
                focus on creating responsive, user-friendly, and scalable
                applications.
              </p>

              <p>
                Over the years, I have developed projects including e-commerce
                platforms, car marketplace applications, online voting systems,
                quiz applications, and other full-stack solutions. I am always
                looking for opportunities to learn, grow, and contribute to
                impactful projects.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to build innovative applications that solve real
                problems, deliver great user experiences, and create value for
                businesses and users."
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};