import { Award, Shield } from "lucide-react";

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Certifications & <span className="text-primary"> Achievements</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* ISC2 Candidate */}
          <div className="gradient-border p-6 card-hover">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">ISC2 Candidate</h3>
                <p className="text-primary mb-2">ISC2</p>
                <p className="text-muted-foreground text-sm">
                  Building foundation in cybersecurity principles and best practices.
                </p>
              </div>
            </div>
          </div>

          {/* Add more certifications here as you get them */}
          <div className="gradient-border p-6 card-hover opacity-50">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">More to Come...</h3>
                <p className="text-muted-foreground text-sm">
                  Currently working on expanding my certifications in AI/ML and development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
