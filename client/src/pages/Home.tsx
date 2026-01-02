import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/Timeline";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Link as ScrollLink } from "react-scroll";
import { ArrowRight, Leaf, Sun, Users, HeartHandshake, MapPin, Mail, Phone, ExternalLink, Store, Utensils } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-background">
      <Navbar />

      {/* === HERO SECTION === */}
      <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Unsplash Image: Scenic poultry farm / agriculture */}
          <img 
            src="https://images.unsplash.com/photo-1542358892-d3b266d6d453?q=80&w=2069&auto=format&fit=crop" 
            alt="Chex Meats Farm Landscape" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-secondary/90 text-white font-medium text-sm mb-6 tracking-wide border border-white/20">
              For a healthier diet
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 max-w-4xl mx-auto">
              Zimbabwe’s Emerging Leader in <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">Quality Poultry</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
              Sustainable agriculture, community empowerment, and premium quality produce from the heart of Zvimba.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <ScrollLink to="ecosystem" smooth={true} duration={800} offset={-80}>
                <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-white rounded-full transition-all hover:scale-105 shadow-xl shadow-primary/30">
                  Explore Our Farm
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </ScrollLink>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* === ABOUT US SECTION === */}
      <section id="about" className="py-20 md:py-32 bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/30 skew-x-12 translate-x-1/4" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Unsplash Image: Farmer in field / portrait style */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop" 
                  alt="Farm operations" 
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-6 text-white backdrop-blur-sm">
                  <p className="font-bold text-lg">Nixon S. Chekenya</p>
                  <p className="text-sm text-white/80">Founder & Managing Director</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <SectionHeading 
                title="Our Roots in Zvimba" 
                subtitle="About Chex Meats" 
                alignment="left"
                className="mb-8" 
              />
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Established in 2023, Chex Meats is a visionary agribusiness located 70km west of Harare in the fertile Zvimba District.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our mission goes beyond poultry production. We are driven to create meaningful rural employment, champion sustainable agricultural practices, and provide Zimbabwe with a healthier, locally-sourced diet.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-muted/50 p-4 rounded-xl border border-border/50">
                  <h4 className="font-bold text-3xl text-primary mb-1">70km</h4>
                  <p className="text-sm text-muted-foreground">From Harare</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-xl border border-border/50">
                  <h4 className="font-bold text-3xl text-secondary mb-1">2023</h4>
                  <p className="text-sm text-muted-foreground">Established</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === ECOSYSTEM SECTION === */}
      <section id="ecosystem" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Ecosystem" subtitle="The Three Pillars" />
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1: Farm */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group border border-border/50"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all z-10" />
                {/* Unsplash: Chickens/Farm */}
                <img 
                  src="https://images.unsplash.com/photo-1545620853-90d453887019?q=80&w=2048&auto=format&fit=crop" 
                  alt="Poultry Farm" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6 text-secondary">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">Chex Meats Farm</h3>
                <p className="text-muted-foreground">
                  The heart of our operations. Dedicated to the ethical production of high-quality broilers, resilient roadrunners, and farm-fresh layer eggs.
                </p>
              </div>
            </motion.div>

            {/* Card 2: Butchery */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group border border-border/50"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all z-10" />
                {/* Unsplash: Meat/Butchery */}
                <img 
                  src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=2070&auto=format&fit=crop" 
                  alt="Butchery" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <Store className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">Chex Meats Butchery</h3>
                <p className="text-muted-foreground">
                  Our retail and wholesale distribution arm, delivering professionally processed chicken to retail chains, hotels, and local households.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Cafe */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group border border-border/50"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all z-10" />
                {/* Unsplash: Cafe/Food */}
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
                  alt="Manara Cafe" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6 text-orange-600">
                  <Utensils className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">Manara Café</h3>
                <p className="text-muted-foreground">
                  A unique farm-to-table restaurant brand concept bringing the freshness of our farm directly to your plate in a premium culinary setting.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === SUSTAINABILITY SECTION === */}
      <section id="sustainability" className="py-20 md:py-32 bg-primary text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-white/80 font-bold tracking-wider uppercase text-sm mb-2 block">Our Impact</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-display">Sustainability & ESG</h2>
            <div className="h-1 w-24 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-center">
            {/* Solar */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 border border-white/20">
                <Sun className="w-10 h-10 text-yellow-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Renewable Energy</h3>
              <p className="text-white/80 leading-relaxed max-w-sm">
                Commitment to environmental stewardship with a target of 80% solar power share across all our operations.
              </p>
            </motion.div>

            {/* Community */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 border border-white/20">
                <HeartHandshake className="w-10 h-10 text-green-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Community</h3>
              <p className="text-white/80 leading-relaxed max-w-sm">
                Deeply integrated with local Zvimba farmers for feed sourcing and creating over 50+ sustainable rural jobs.
              </p>
            </motion.div>

            {/* Empowerment */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 border border-white/20">
                <Users className="w-10 h-10 text-blue-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Empowerment</h3>
              <p className="text-white/80 leading-relaxed max-w-sm">
                Dedicated focus on uplifting marginalized groups through targeted women and youth employment programs.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === ROADMAP SECTION === */}
      <section id="roadmap" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading title="Operational Roadmap" subtitle="Our Journey" />
          <Timeline />
        </div>
      </section>

      {/* === CONTACT SECTION === */}
      <section id="contact" className="py-20 md:py-32 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading title="Get in Touch" subtitle="Contact for Investment & Inquiries" />

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-border/50">
                <h3 className="text-2xl font-bold mb-6 font-display">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Our Location</h4>
                      <p className="text-muted-foreground">Zvimba District, Mashonaland West<br />70km West of Harare, Zimbabwe</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Email Us</h4>
                      <p className="text-muted-foreground">info@chexmeats.co.zw</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Call Us</h4>
                      <p className="text-muted-foreground">+263 77 123 4567</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                   <h4 className="font-semibold text-lg mb-2">Target Market</h4>
                   <p className="text-muted-foreground text-sm">Proudly serving retail chains, hotels, restaurants, and local households across the region.</p>
                </div>
              </div>

              {/* Legal Notice */}
              <div className="bg-primary text-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-start gap-3">
                  <ExternalLink className="w-5 h-5 mt-1 shrink-0 text-secondary" />
                  <div>
                    <h4 className="font-bold mb-1">Registered Entity</h4>
                    <p className="text-sm text-white/80">
                      Chex Meats (Private) Limited is registered under the Companies Act [Chapter 24:31].
                      <br />
                      <span className="font-mono text-xs opacity-75 mt-2 block">Reg No: 14028/2023</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="bg-foreground text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 border-b border-white/10 pb-12 mb-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-display font-bold mb-2">Chex Meats</h2>
              <p className="text-white/60 text-sm max-w-xs">
                Zimbabwe’s emerging leader in quality poultry and sustainable agriculture.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm text-white/80">
               <ScrollLink to="hero" smooth={true} className="hover:text-white cursor-pointer transition-colors">Home</ScrollLink>
               <ScrollLink to="about" smooth={true} className="hover:text-white cursor-pointer transition-colors">About</ScrollLink>
               <ScrollLink to="ecosystem" smooth={true} className="hover:text-white cursor-pointer transition-colors">Ecosystem</ScrollLink>
               <ScrollLink to="sustainability" smooth={true} className="hover:text-white cursor-pointer transition-colors">Sustainability</ScrollLink>
               <ScrollLink to="contact" smooth={true} className="hover:text-white cursor-pointer transition-colors">Contact</ScrollLink>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <p>&copy; {new Date().getFullYear()} Chex Meats (Private) Limited. All rights reserved.</p>
            <p>Designed with excellence for Zimbabwe.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
