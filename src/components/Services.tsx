import { useEffect, useRef } from 'react';
import { Code2, ShoppingCart, Box, Zap } from 'lucide-react';

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services: ServiceCard[] = [
  {
    icon: <ShoppingCart className="w-8 h-8" />,
    title: 'E-Commerce Stores',
    description: 'Powerful online stores that convert visitors into customers with seamless shopping experiences.',
  },
  {
    icon: <Box className="w-8 h-8" />,
    title: '3D Websites',
    description: 'Immersive 3D web experiences that captivate and engage your audience in unprecedented ways.',
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    title: 'Portfolios',
    description: 'Stunning portfolio sites that showcase your work and tell your unique story to the world.',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'AI Chatbots',
    description: 'Intelligent conversational AI that enhances customer support and engagement 24/7.',
  },
];

const Services = () => {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative z-10 py-20 px-6 before:absolute before:inset-0 before:bg-white/5 before:pointer-events-none">
      <div className="max-w-7xl mx-auto relative">
        <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg">
          Services
        </h2>
        <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto drop-shadow-md">
          We craft digital solutions tailored to your unique vision and business goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <div className="h-full p-8 rounded-xl bg-gradient-to-br from-cyan-900/30 to-teal-900/30 border border-cyan-500/40 hover:border-cyan-400/70 hover:bg-gradient-to-br hover:from-cyan-900/40 hover:to-teal-900/40 transition-all duration-300 group cursor-pointer shadow-lg">
                <div className="text-cyan-400 mb-6 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-md">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 drop-shadow-md">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed drop-shadow-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
