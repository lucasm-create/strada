import React from 'react';
import { 
  Building2, 
  Scale, 
  Plane, 
  Briefcase, 
  UserCircle2, 
  Clock, 
  TrendingUp, 
  ShieldCheck,
  Landmark,
  Award,
  Trophy,
  Quote
} from 'lucide-react';

const PRACTICE_AREAS = [
  {
    icon: <Briefcase className="w-6 h-6 mb-4" />,
    title: "Corporate Law",
    description: "Expert guidance for business formation, mergers, acquisitions, and compliance."
  },
  {
    icon: <Building2 className="w-6 h-6 mb-4" />,
    title: "Real Estate",
    description: "Our team handles commercial and residential transactions with precision, protecting your investments in the booming Miami real estate market."
  },
  {
    icon: <Plane className="w-6 h-6 mb-4" />,
    title: "Immigration",
    description: "We provide expert guidance on investor visas, employment-based residency, and complex cross-border mobility for international professionals."
  },
  {
    icon: <Scale className="w-6 h-6 mb-4" />,
    title: "Litigation",
    description: "Our firm represents clients in commercial disputes, arbitrations, and complex civil litigation with a focus on favorable and strategic resolutions."
  }
];

const WHY_CHOOSE_US = [
  { icon: <UserCircle2 className="w-6 h-6 mx-auto mb-3 text-brand-gold" />, label: "DIRECT ATTORNEY ACCESS" },
  { icon: <Clock className="w-6 h-6 mx-auto mb-3 text-brand-gold" />, label: "FAST RESPONSE TIMES" },
  { icon: <Building2 className="w-6 h-6 mx-auto mb-3 text-brand-gold" />, label: "DEEP REAL ESTATE EXPERIENCE" },
  { icon: <TrendingUp className="w-6 h-6 mx-auto mb-3 text-brand-gold" />, label: "BUSINESS-MINDED LEGAL ADVICE" },
  { icon: <ShieldCheck className="w-6 h-6 mx-auto mb-3 text-brand-gold" />, label: "PERSONALIZED REPRESENTATION" }
];

const INSIGHTS = [
  {
    category: "CORPORATE LAW",
    date: "OCT 12, 2026",
    title: "Navigating Cross-Border Mergers in the Current Climate",
    description: "An in-depth analysis of regulatory changes affecting international M&A transactions in the Americas."
  },
  {
    category: "REAL ESTATE",
    date: "SEP 28, 2026",
    title: "Commercial Real Estate Trends in South Florida",
    description: "Key considerations for foreign investors looking to capitalize on Miami's booming commercial sector."
  },
  {
    category: "IMMIGRATION",
    date: "SEP 15, 2026",
    title: "The Future of Investor Visas",
    description: "Strategic advice for navigating the latest updates to the EB-5 immigrant investor program."
  }
];

const LEADERSHIP = [
  {
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=600",
    name: "Ricardo Estrada",
    role: "SENIOR PARTNER",
    bio: "With over 30 years of experience, Ricardo leads our firm with a focus on corporate strategy and international litigation."
  },
  {
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    name: "Elena Rodriguez",
    role: "MANAGING PARTNER",
    bio: "Elena specializes in real estate and complex immigration matters, bridging local expertise with global vision."
  },
  {
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
    name: "Julian Velez",
    role: "ASSOCIATE ATTORNEY",
    bio: "Julian brings a sharp focus to commercial disputes and is dedicated to providing uncompromising legal representation."
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white z-50 border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-20 flex items-center justify-between">
          <div className="font-serif text-xl tracking-wide uppercase font-medium">
            Estrada &<br />Associates
          </div>
          
          <div className="hidden md:flex gap-8 text-[12px] font-semibold tracking-widest uppercase">
            <a href="#" className="hover:text-brand-gold transition-colors">Practice Areas</a>
            <a href="#" className="hover:text-brand-gold transition-colors">About Us</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Insights</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="text-sm font-medium">
              <span className="font-bold border-b border-brand-gold pb-0.5 mr-2">English</span>
              <span className="text-gray-400 mr-2">|</span>
              <span className="text-gray-400 hover:text-brand-charcoal cursor-pointer transition-colors">Español</span>
            </div>
            <button className="bg-brand-charcoal text-white px-6 py-3 text-[12px] font-semibold tracking-widest uppercase hover:bg-brand-gold transition-colors">
              Consultation
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 h-[80vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Law Office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-charcoal/80"></div>
        </div>
        
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 w-full text-white">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl lg:text-[64px] font-serif leading-[1.1] mb-6">
              Protecting Real Estate Investments and Growing Businesses Across South Florida
            </h1>
            <div className="pl-6 border-l-2 border-brand-gold mb-10 text-lg text-gray-200">
              Tailored solutions for complex legal challenges.
            </div>
            <button className="bg-brand-gold text-white px-8 py-4 text-[12px] font-semibold tracking-widest uppercase hover:bg-[#b08d4a] transition-colors">
              Book a Consultation →
            </button>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-24 bg-brand-neutral">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Practice Areas</h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRACTICE_AREAS.map((area, idx) => (
              <div key={idx} className="bg-white p-10 border border-gray-200 transition-shadow hover:shadow-lg">
                {area.icon}
                <h3 className="text-xl font-serif mb-4">{area.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Clients Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Why Clients Choose Estrada & Associates</h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12 lg:gap-20">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div key={idx} className="text-center w-32">
                <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="text-[10px] font-bold tracking-widest uppercase leading-tight">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Integrity */}
      <section className="py-24 bg-brand-neutral">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-serif mb-6">Trust & Integrity</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                Rooted in Miami, Estrada & Associates bridges local expertise with global perspective. Our bilingual team is dedicated to providing uncompromising legal representation tailored to the specific nuances of cross-border and domestic matters.
              </p>
              <a href="#" className="inline-flex items-center text-[12px] font-bold tracking-widest uppercase text-brand-gold border-b pb-1 border-brand-gold hover:text-[#b08d4a] hover:border-[#b08d4a] transition-colors">
                Learn more about our firm →
              </a>
            </div>
            <div className="h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000" 
                alt="Conference Room" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Excellence Grounded */}
      <section className="py-24 bg-brand-charcoal text-white">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="order-2 md:order-1 h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-4">About the Firm</div>
              <h2 className="text-5xl font-serif mb-6 leading-tight">Excellence Grounded in Experience</h2>
              <p className="text-gray-300 mb-10 leading-relaxed text-lg">
                Founded on the principles of integrity, precision, and unwavering advocacy, Estrada & Associates has served the Miami community for over two decades. We specialize in navigating the complexities of international law, providing our clients with strategic counsel that bridges the gap between local expertise and global perspective.
              </p>
              <button className="bg-brand-gold text-white px-8 py-4 text-[12px] font-semibold tracking-widest uppercase hover:bg-[#b08d4a] transition-colors">
                Learn more about our philosophy →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Insights & News */}
      <section className="py-24 bg-brand-neutral">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Insights & Latest News</h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {INSIGHTS.map((insight, idx) => (
              <div key={idx} className="bg-white p-8 border border-gray-200">
                <div className="text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-4">
                  {insight.category} • {insight.date}
                </div>
                <h3 className="text-2xl font-serif mb-4 leading-tight">{insight.title}</h3>
                <p className="text-sm text-gray-600 mb-8 leading-relaxed">{insight.description}</p>
                <a href="#" className="inline-flex items-center text-[11px] font-bold tracking-widest uppercase hover:text-brand-gold transition-colors">
                  Read Article →
                </a>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="#" className="inline-flex items-center text-[12px] font-bold tracking-widest uppercase text-brand-gold border-b pb-1 border-brand-gold hover:text-[#b08d4a] hover:border-[#b08d4a] transition-colors">
              View all insights →
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="pt-8 md:pt-0">
              <Landmark className="w-10 h-10 mx-auto text-brand-gold mb-6" />
              <div className="text-6xl font-serif mb-4">$500M+</div>
              <div className="text-[11px] font-bold tracking-widest uppercase text-gray-500">In Transactions Managed</div>
            </div>
            <div className="pt-8 md:pt-0">
              <Award className="w-10 h-10 mx-auto text-brand-gold mb-6" />
              <div className="text-6xl font-serif mb-4">20+</div>
              <div className="text-[11px] font-bold tracking-widest uppercase text-gray-500">Years of Legal Excellence</div>
            </div>
            <div className="pt-8 md:pt-0">
              <Trophy className="w-10 h-10 mx-auto text-brand-gold mb-6" />
              <div className="text-6xl font-serif mb-4">Top-Tier</div>
              <div className="text-[11px] font-bold tracking-widest uppercase text-gray-500">Real Estate Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Perspectives */}
      <section className="py-24 bg-brand-charcoal text-white">
         <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Client Perspectives</h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-gray-800 p-10 relative">
              <Quote className="w-8 h-8 text-brand-gold mb-6" />
              <p className="text-lg leading-relaxed mb-8 italic">
                "Estrada & Associates navigated our complex cross-border merger with unparalleled precision. Their strategic insight was instrumental to our successful acquisition."
              </p>
              <div>
                <div className="font-bold">Marcus Thorne</div>
                <div className="text-[10px] tracking-widest uppercase text-gray-400 mt-1">CEO, Global Logistics</div>
              </div>
            </div>
            <div className="border border-gray-800 p-10 relative">
              <Quote className="w-8 h-8 text-brand-gold mb-6" />
              <p className="text-lg leading-relaxed mb-8 italic">
                "Their real estate team provided flawless execution on our commercial development project in Brickell. A truly remarkable level of dedication and local expertise."
              </p>
              <div>
                <div className="font-bold">Sarah Jenkins</div>
                <div className="text-[10px] tracking-widest uppercase text-gray-400 mt-1">Principal Developer</div>
              </div>
            </div>
             <div className="border border-gray-800 p-10 relative">
              <Quote className="w-8 h-8 text-brand-gold mb-6" />
              <p className="text-lg leading-relaxed mb-8 italic">
                "Securing investor visas for our executive team seemed daunting until we partnered with Elena and her team. Their deep understanding of immigration law made all the difference."
              </p>
              <div>
                <div className="font-bold">Alejandro Ruiz</div>
                <div className="text-[10px] tracking-widest uppercase text-gray-400 mt-1">Tech Founder</div>
              </div>
            </div>
          </div>
         </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-brand-neutral">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Our Leadership</h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEADERSHIP.map((leader, idx) => (
              <div key={idx} className="bg-white border border-gray-200">
                <div className="h-[300px] overflow-hidden">
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif mb-2">{leader.name}</h3>
                  <div className="text-[11px] font-bold tracking-widest uppercase text-brand-gold mb-4">{leader.role}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Request a Consultation</h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
          </div>

          <form className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-[11px] font-bold tracking-widest uppercase text-gray-500 mb-2">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Jane Doe"
                  className="w-full border-b-[2px] border-brand-charcoal text-lg py-3 outline-none focus:border-brand-gold transition-colors bg-transparent placeholder-gray-300 rounded-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold tracking-widest uppercase text-gray-500 mb-2">Email</label>
                <input 
                  type="email" 
                  placeholder="jane@example.com"
                  className="w-full border-b-[2px] border-brand-charcoal text-lg py-3 outline-none focus:border-brand-gold transition-colors bg-transparent placeholder-gray-300 rounded-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-widest uppercase text-gray-500 mb-2">Inquiry</label>
              <textarea 
                placeholder="How can we help you?"
                rows={4}
                className="w-full border-b-[2px] border-brand-charcoal text-lg py-3 outline-none focus:border-brand-gold transition-colors bg-transparent placeholder-gray-300 resize-none rounded-none"
              ></textarea>
            </div>
            <div>
              <button type="button" className="bg-brand-charcoal text-white px-10 py-4 text-[12px] font-semibold tracking-widest uppercase hover:bg-brand-gold transition-colors">
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-charcoal text-white py-16 border-t border-gray-800">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-end mb-12">
            <div>
              <div className="font-serif text-2xl tracking-wide uppercase font-medium mb-6">
                Estrada &<br />Associates
              </div>
              <div className="text-gray-400 text-sm leading-relaxed">
                1200 Brickell Avenue, Suite 1500<br />
                Miami, FL 33131<br />
                +1 (305) 555-0199
              </div>
            </div>
            <div className="flex gap-8 text-[11px] font-bold tracking-widest uppercase md:justify-end">
              <a href="#" className="hover:text-brand-gold transition-colors">Legal Notice</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
              <a href="#" className="text-brand-gold">Bilingual Services</a>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>© 2026 Estrada & Associates. All rights reserved. Miami, FL.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
