import { Code2, Rocket } from "lucide-react";

const projects = [
  // Add your projects here when ready
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          My <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm currently working on exciting projects. Stay tuned for updates as I build and learn new technologies!
        </p>

        {projects.length === 0 ? (
          <div className="max-w-2xl mx-auto">
            <div className="gradient-border p-12 text-center">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-primary/10">
                  <Rocket className="h-12 w-12 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Projects Coming Soon!</h3>
              <p className="text-muted-foreground mb-6">
                I'm actively working on building projects to showcase my skills in AI/ML, API development, and workflow automation. 
                Check back soon to see what I'm creating!
              </p>
              <div className="flex flex-wrap justify-center gap-3 text-sm">
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary">Python Projects</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary">AI/ML</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary">API Development</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary">N8N Automation</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, key) => (
              <div
                key={key}
                className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
              >
                {/* Project cards will appear here when you add projects */}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
