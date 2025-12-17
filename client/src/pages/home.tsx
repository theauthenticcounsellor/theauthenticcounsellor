import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Clock, Users, Heart, Leaf, Video, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import heroImage from "@assets/generated_images/narrabeen_beach_golden_hour.png";
import meganPhoto from "@assets/stock_images/professional_woman_t_690aac95.jpg";

const BOOKING_URL = "https://www.halaxy.com/book/the-authentic-counsellor-15-min-consultation/location/1084771";
const PHONE_NUMBER = "0478 832 568";
const EMAIL = "megan@theauthenticcounsellor.com.au";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About Megan" },
    { href: "#services", label: "Services" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      role="banner"
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" role="navigation" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a 
            href="#" 
            className="font-serif text-xl sm:text-2xl font-medium text-foreground" 
            data-testid="link-home"
            aria-label="The Authentic Counsellor - Home"
          >
            The Authentic Counsellor
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a 
              href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} 
              className="text-sm text-muted-foreground flex items-center gap-2" 
              data-testid="link-phone-nav"
              aria-label={`Call ${PHONE_NUMBER}`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">{PHONE_NUMBER}</span>
            </a>
            <ThemeToggle />
            <Button asChild data-testid="button-book-nav">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book Free Call
              </a>
            </Button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background/98 backdrop-blur-md absolute left-0 right-0 top-full border-t border-border shadow-lg"
              role="menu"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-base font-medium text-foreground py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    role="menuitem"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-border space-y-3">
                  <a 
                    href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} 
                    className="flex items-center gap-2 text-muted-foreground"
                    data-testid="link-phone-mobile"
                    aria-label={`Call ${PHONE_NUMBER}`}
                  >
                    <Phone className="w-4 h-4" />
                    {PHONE_NUMBER}
                  </a>
                  <Button asChild className="w-full" data-testid="button-book-mobile">
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      Book Free Call
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero section">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
        role="img"
        aria-label="Beautiful Narrabeen Beach at golden hour"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="space-y-6 sm:space-y-8"
        >
          <motion.p
            variants={fadeInUp}
            className="text-white/80 text-sm sm:text-base tracking-widest uppercase font-medium"
            data-testid="text-hero-location"
          >
            Sydney Northern Beaches & North Shore
          </motion.p>
          
          <motion.h1
            variants={fadeInUp}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-tight"
            data-testid="text-hero-headline"
          >
            Feeling stuck in patterns that no longer serve you?
          </motion.h1>
          
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl lg:text-2xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed"
            data-testid="text-hero-subheadline"
          >
            You deserve relationships that feel authentic and fulfilling. Let's discover the better version of you—together.
          </motion.p>
          
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              size="lg"
              asChild
              className="text-base px-8 py-6 bg-white/20 backdrop-blur-md border border-white/30 text-white"
              data-testid="button-book-hero"
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book Your Free 15-Min Call
              </a>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              asChild
              className="text-white border-white/30"
              data-testid="button-learn-more"
            >
              <a href="#about">
                Learn More About Me
              </a>
            </Button>
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a 
            href="#about" 
            className="text-white/60 animate-bounce block p-2" 
            aria-label="Scroll down to learn more"
            data-testid="link-scroll-down"
          >
            <ChevronDown className="w-8 h-8" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 bg-background" aria-label="About Megan">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <motion.div variants={fadeInUp} className="order-2 lg:order-1">
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4" data-testid="text-about-label">
              Meet Your Counsellor
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-6 leading-tight" data-testid="text-about-heading">
              Hi, I'm Megan
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p data-testid="text-about-p1">
                I understand the frustration and loneliness that can come with relationship struggles. You're a busy professional juggling life admin, work, and relationships—and sometimes it feels like no one ever taught you how to navigate it all.
              </p>
              <p data-testid="text-about-p2">
                As an accredited member of the Australian Counselling Association, I provide a safe and supportive space to help you navigate life's challenges. Whether you're facing personal struggles or difficulties in your relationships, I'm here to help you find clarity.
              </p>
              <p data-testid="text-about-p3">
                My approach is hands-on and practical—I use whiteboards, worksheets, and actionable strategies you can apply immediately. Because I believe there's a better, more authentic version of you waiting to emerge.
              </p>
            </div>
            
            <Card className="mt-8">
              <CardContent className="p-6">
                <blockquote>
                  <p className="font-serif text-lg italic text-foreground" data-testid="text-quote">
                    "Being authentic means embracing your true self, expressing your unique perspectives and values, and living a life that aligns with your deepest desires and passions."
                  </p>
                  <footer className="mt-3 text-sm text-muted-foreground">— Megan Tregilgas</footer>
                </blockquote>
              </CardContent>
            </Card>
            
            <div className="mt-8">
              <Button asChild size="lg" data-testid="button-book-about">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Start Your Journey With Me
                </a>
              </Button>
            </div>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="order-1 lg:order-2">
            <div className="relative">
              <img
                src={meganPhoto}
                alt="Megan Tregilgas - The Authentic Counsellor, a warm and approachable professional counsellor"
                className="w-full max-w-md mx-auto lg:max-w-none rounded-lg shadow-lg object-cover aspect-[4/5]"
                data-testid="img-megan"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-primary text-primary-foreground px-6 py-3 rounded-lg shadow-md">
                <p className="text-sm font-medium" data-testid="text-aca-badge">ACA Accredited</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function WhoIHelpSection() {
  const challenges = [
    "Stuck in unhealthy relationship patterns",
    "Struggling with co-dependency or people-pleasing",
    "Difficulty setting and maintaining boundaries",
    "Communication challenges with your partner",
    "Low self-esteem affecting your relationships",
    "Navigating major life transitions"
  ];

  const goals = [
    { icon: Heart, text: "Healthier, more fulfilling relationships" },
    { icon: Users, text: "Improved communication and stronger boundaries" },
    { icon: Award, text: "Increased self-awareness and greater self-esteem" }
  ];

  return (
    <section className="py-20 sm:py-28 bg-card" aria-label="Who I help">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.p variants={fadeInUp} className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            Is This You?
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-6" data-testid="text-whoihelp-heading">
            You're Ready for Change
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I support individuals and couples who want to improve their relationships and create more fulfilling connections.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="font-serif text-2xl font-light text-foreground mb-6">
              Do you find yourself...
            </h3>
            <ul className="space-y-4" role="list">
              {challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3" data-testid={`list-challenge-${index}`}>
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" aria-hidden="true" />
                  <span className="text-muted-foreground">{challenge}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="font-serif text-2xl font-light text-foreground mb-6">
              Your goals are clear
            </h3>
            <div className="space-y-4">
              {goals.map((goal, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-4 p-4 bg-background rounded-lg"
                  data-testid={`card-goal-${index}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <goal.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <span className="text-foreground font-medium">{goal.text}</span>
                </div>
              ))}
            </div>
            
            <Card className="mt-8 bg-primary/5 border-primary/10">
              <CardContent className="p-6">
                <p className="text-foreground">
                  I'm here to help you break free from patterns that no longer serve you. Ready to invest in yourself?
                </p>
                <Button asChild className="mt-4" data-testid="button-book-who">
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Let's Work Together
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: Users,
      title: "Individual Counselling",
      duration: "50 minutes",
      description: "Gain clarity, build resilience, and develop practical strategies to manage stress, anxiety, self-doubt, or major life transitions. An opportunity for personal growth and emotional well-being."
    },
    {
      icon: Heart,
      title: "Couples Counselling",
      duration: "80 minutes",
      description: "Strengthen your relationship by improving communication, resolving conflicts, and rebuilding trust. Whether you're feeling disconnected or seeking tools to navigate challenges together."
    },
    {
      icon: Leaf,
      title: "Walk n Talk Therapy",
      duration: "50 minutes",
      description: "Blend nature's therapeutic benefits with physical activity. Sessions held along beautiful Narrabeen Beach, combining movement and counselling for a unique healing experience."
    },
    {
      icon: Video,
      title: "Telehealth Sessions",
      duration: "50 minutes",
      description: "Access professional counselling from the comfort of your home. Convenient phone or secure video sessions with the same quality care as in-person appointments."
    },
    {
      icon: Award,
      title: "NDIS Counselling",
      duration: "50 minutes",
      description: "Capacity building support for NDIS participants. Registered provider offering tailored counselling services to support your individual goals and wellbeing journey."
    },
    {
      icon: Clock,
      title: "Free Consultation",
      duration: "15 minutes",
      description: "Not sure if counselling is right for you? Book a free 15-minute consultation to discuss your needs and see if we're the right fit—no commitment required."
    }
  ];

  return (
    <section id="services" className="py-20 sm:py-28 lg:py-32 bg-background" aria-label="Services">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.p variants={fadeInUp} className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            How I Can Help
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-6" data-testid="text-services-heading">
            Services Tailored to You
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every journey is unique. I offer flexible options to support you wherever you are.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="h-full overflow-visible hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer" data-testid={`card-service-${index}`}>
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-3">
                    {service.duration}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mt-12"
        >
          <Button asChild size="lg" data-testid="button-book-services">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book Your Free 15-Min Consultation
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ApproachSection() {
  const approaches = [
    { name: "CBT", full: "Cognitive Behavioural Therapy" },
    { name: "ACT", full: "Acceptance Commitment Therapy" },
    { name: "SFT", full: "Solution Focus Therapy" },
    { name: "Gottman", full: "Gottman Method Couples Therapy" }
  ];

  return (
    <section className="py-20 sm:py-28 bg-card" aria-label="Therapeutic approaches">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.p variants={fadeInUp} className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            My Approach
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-4xl font-light text-foreground mb-6" data-testid="text-approach-heading">
            Evidence-Based Therapies
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I use proven therapeutic methods tailored to your unique needs.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="text-center p-6 bg-background rounded-lg"
              data-testid={`card-approach-${index}`}
            >
              <p className="font-serif text-2xl text-primary font-medium mb-2">
                {approach.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {approach.full}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Megan has been my dedicated counsellor for nearly two years, providing consistent support and guidance. Her empathetic nature, active listening skills, and commitment to fostering a trusting therapeutic relationship have significantly contributed to my personal growth and well-being.",
      author: "Katherine C",
      context: "Individual Counselling Client"
    },
    {
      quote: "I am really enjoying the subject and appreciate all your time and energy in the execution of the workshop. Just a quick note of gratitude and a little thank you for your assistance with the delivery of your group on Anxiety.",
      author: "Anonymous",
      context: "Group Workshop Participant"
    },
    {
      quote: "Her new place in St. Leonard's is lovely – spacious, clean, and cozy. It enhances the overall therapeutic experience, creating a comfortable environment for our sessions. Megan's commitment to both the quality of her counselling and the atmosphere of her space makes her invaluable.",
      author: "Katherine C",
      context: "Regular Client"
    }
  ];

  return (
    <section id="testimonials" className="py-20 sm:py-28 lg:py-32 bg-background" aria-label="Testimonials">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.p variants={fadeInUp} className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            Client Stories
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-6" data-testid="text-testimonials-heading">
            What People Say
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="h-full" data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="text-4xl text-primary/20 font-serif mb-4" aria-hidden="true">"</div>
                  <blockquote className="flex-grow">
                    <p className="text-muted-foreground text-sm leading-relaxed italic">
                      {testimonial.quote}
                    </p>
                  </blockquote>
                  <footer className="mt-6 pt-4 border-t border-border">
                    <p className="font-medium text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.context}</p>
                  </footer>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-primary text-primary-foreground" aria-label="Call to action">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6" data-testid="text-cta-heading">
            Ready to Take the First Step?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg sm:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            No matter where you are on your journey, seeking support is a powerful step toward healing, growth, and creating meaningful change.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="text-base px-8"
              data-testid="button-book-cta"
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book Your Free 15-Min Call
              </a>
            </Button>
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-primary-foreground/90 transition-colors hover:text-primary-foreground"
              data-testid="link-phone-cta"
              aria-label={`Call ${PHONE_NUMBER}`}
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span className="text-lg">{PHONE_NUMBER}</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  const locations = [
    {
      name: "St Leonards",
      address: "Suite 409 / 480 Pacific Highway, St Leonards NSW 2065"
    },
    {
      name: "Narrabeen",
      address: "9/12 Rickard Road, North Narrabeen NSW 2101"
    }
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-card" aria-label="Contact">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-12"
        >
          <motion.div variants={fadeInUp}>
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Get in Touch
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground mb-6" data-testid="text-contact-heading">
              Let's Start a Conversation
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              I would love for you to consider me as your partner on this journey of self-discovery and transformation. I offer after-hours sessions and free 15-minute consultations.
            </p>
            
            <div className="space-y-4">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                className="flex items-center gap-4 text-foreground hover-elevate p-3 rounded-lg -mx-3"
                data-testid="link-contact-phone"
                aria-label={`Call ${PHONE_NUMBER}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{PHONE_NUMBER}</p>
                </div>
              </a>
              
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-4 text-foreground hover-elevate p-3 rounded-lg -mx-3"
                data-testid="link-contact-email"
                aria-label={`Email ${EMAIL}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium break-all">{EMAIL}</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h3 className="font-serif text-2xl font-light text-foreground mb-6">
              Locations
            </h3>
            <div className="space-y-4">
              {locations.map((location, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-4 bg-background rounded-lg"
                  data-testid={`card-location-${index}`}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{location.name}</p>
                    <p className="text-sm text-muted-foreground">{location.address}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <Button asChild size="lg" className="w-full sm:w-auto" data-testid="button-book-contact">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Book Your Free Consultation
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-foreground text-background" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-serif text-xl font-medium mb-4" data-testid="text-footer-brand">The Authentic Counsellor</p>
            <p className="text-sm opacity-70 leading-relaxed">
              Supporting individuals and couples on Sydney's Northern Beaches and North Shore.
            </p>
          </div>
          
          <div>
            <p className="font-medium mb-4">Quick Links</p>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#about" className="transition-opacity hover:opacity-100" data-testid="link-footer-about">About Megan</a></li>
                <li><a href="#services" className="transition-opacity hover:opacity-100" data-testid="link-footer-services">Services</a></li>
                <li><a href="#testimonials" className="transition-opacity hover:opacity-100" data-testid="link-footer-testimonials">Testimonials</a></li>
                <li><a href="#contact" className="transition-opacity hover:opacity-100" data-testid="link-footer-contact">Contact</a></li>
              </ul>
            </nav>
          </div>
          
          <div>
            <p className="font-medium mb-4">Services</p>
            <ul className="space-y-2 text-sm opacity-70">
              <li>Individual Counselling</li>
              <li>Couples Counselling</li>
              <li>Walk n Talk Therapy</li>
              <li>Telehealth Sessions</li>
            </ul>
          </div>
          
          <div>
            <p className="font-medium mb-4">Contact</p>
            <ul className="space-y-2 text-sm opacity-70">
              <li><a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} data-testid="link-footer-phone">{PHONE_NUMBER}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="break-all" data-testid="link-footer-email">{EMAIL}</a></li>
            </ul>
            <div className="flex items-center gap-4 mt-4 flex-wrap">
              <span className="text-xs opacity-50">ACA Member</span>
              <span className="text-xs opacity-50">NDIS Provider</span>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-background/10 text-center text-sm opacity-50">
          <p data-testid="text-copyright">&copy; {currentYear} The Authentic Counsellor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <Button
            asChild
            size="lg"
            className="shadow-xl"
            data-testid="button-book-floating"
          >
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book Free Call
            </a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <AboutSection />
        <WhoIHelpSection />
        <ServicesSection />
        <ApproachSection />
        <TestimonialsSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
