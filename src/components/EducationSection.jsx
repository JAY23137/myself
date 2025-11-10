import { GraduationCap, Calendar, MapPin } from "lucide-react";

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Education</span>
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          {/* GTU Education */}
          <div className="gradient-border p-8 card-hover">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2">
                  Gujarat Technological University (GTU)
                </h3>
                <p className="text-lg text-primary mb-3">
                  AI & Machine Learning
                </p>
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>2024 - Present</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>Gujarat, India</span>
                  </div>
                </div>
                <p className="text-muted-foreground mt-4">
                  Currently pursuing studies in Artificial Intelligence and Machine Learning, 
                  focusing on developing practical skills in AI technologies, backend development, 
                  and modern software engineering practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
