import { motion } from "framer-motion";
import { Briefcase, Sprout, Store, Utensils } from "lucide-react";

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const milestones: Milestone[] = [
  {
    year: "2023",
    title: "Foundation",
    description: "Established in Zvimba with initial infrastructure development.",
    icon: Sprout,
  },
  {
    year: "2026",
    title: "Official Launch",
    description: "Scale-up of poultry production and market entry.",
    icon: Briefcase,
  },
  {
    year: "2028",
    title: "Expansion",
    description: "Introducing automated processing and wider distribution.",
    icon: Store,
  },
  {
    year: "2030",
    title: "Full Ecosystem",
    description: "Launch of Butchery & Manara Café farm-to-table concept.",
    icon: Utensils,
  },
];

export function Timeline() {
  return (
    <div className="relative container mx-auto px-4 py-8">
      {/* Vertical Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-border transform md:-translate-x-1/2 hidden md:block" />
      
      <div className="space-y-12 md:space-y-24">
        {milestones.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative flex flex-col md:flex-row items-center ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Content Side */}
            <div className="w-full md:w-1/2 p-4 md:px-12">
              <div className={`bg-card p-6 rounded-2xl shadow-lg border border-border/50 hover:shadow-xl transition-all duration-300 ${
                index % 2 === 0 ? "md:text-left" : "md:text-right"
              }`}>
                <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-bold mb-3">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold mb-2 text-primary">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>

            {/* Center Icon */}
            <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 md:-translate-x-1/2 w-10 h-10 md:w-12 md:h-12 bg-white border-4 border-primary rounded-full flex items-center justify-center z-10 hidden md:flex shadow-lg">
              <item.icon className="w-5 h-5 text-primary" />
            </div>
            
            {/* Mobile Timeline Line support - hidden on desktop */}
            <div className="md:hidden pl-4 border-l-2 border-border ml-4 mt-4 pb-8 space-y-4">
               {/* This space intentionally left to create structure on mobile */}
            </div>

            {/* Empty Side for Balance */}
            <div className="w-full md:w-1/2" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
