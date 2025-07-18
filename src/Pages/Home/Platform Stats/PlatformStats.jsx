import React from 'react';
import { Users, BookOpen, GraduationCap, Award } from 'lucide-react';

const PlatformStats = () => {
  const stats = [
    {
      icon: Users,
      number: "10,000+",
      label: "Active Students",
      description: "Students learning together"
    },
    {
      icon: GraduationCap,
      number: "500+",
      label: "Expert Tutors",
      description: "Qualified educators"
    },
    {
      icon: BookOpen,
      number: "50,000+",
      label: "Study Sessions",
      description: "Completed successfully"
    },
    {
      icon: Award,
      number: "95%",
      label: "Success Rate",
      description: "Student satisfaction"
    }
  ];

  return (
    <section className="py-16  relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-50 h-32 bg-violet-500 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-fuchsia-500 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Platform Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students and tutors who have already transformed their learning experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-gradient">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-foreground">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional impact statement */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-soft border border-white/50 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Why Students Choose EduBridge</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-primary font-semibold text-lg mb-2">Personalized Learning</div>
                <p className="text-muted-foreground text-sm">Tailored study sessions that adapt to your learning style and pace</p>
              </div>
              <div>
                <div className="text-primary font-semibold text-lg mb-2">Expert Guidance</div>
                <p className="text-muted-foreground text-sm">Learn from qualified tutors with proven track records</p>
              </div>
              <div>
                <div className="text-primary font-semibold text-lg mb-2">Collaborative Environment</div>
                <p className="text-muted-foreground text-sm">Connect with peers and build lasting study partnerships</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformStats;