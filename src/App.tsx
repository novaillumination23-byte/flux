import AnimatedShaderHero from './components/AnimatedShaderHero';
import ScrollExpandImage from './components/ScrollExpandImage';
import StorySection from './components/StorySection';
import Services from './components/Services';
import Testimonials from './components/Testimonials';

const storyContent = [
  {
    title: 'Vision',
    description: 'We transform abstract ideas into tangible digital realities. Every pixel, every interaction, every moment is crafted with intention.',
  },
  {
    title: 'Craft',
    description: 'Our work is defined by meticulous attention to detail and a relentless pursuit of perfection. We don\'t just build websites — we create experiences.',
  },
  {
    title: 'Innovation',
    description: 'Pushing boundaries is in our DNA. We blend cutting-edge technology with timeless design principles to create something truly extraordinary.',
  },
  {
    title: 'Impact',
    description: 'Great design doesn\'t just look beautiful — it drives results. We create digital experiences that captivate audiences and elevate brands.',
  },
];

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-900/30 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
            Flux Studio
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition">About</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition">Services</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition">Work</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition">Contact</a>
          </nav>
        </div>
      </header>

      <AnimatedShaderHero />

      <ScrollExpandImage imageSrc="/chatgpt_image_jan_25,_2026_at_06_54_15_pm.png">
        <div className="relative">
          {storyContent.map((content, index) => (
            <StorySection
              key={index}
              title={content.title}
              description={content.description}
              index={index}
            />
          ))}
        </div>

        <Services />

        <Testimonials />
      </ScrollExpandImage>

      <footer className="relative z-10 py-20 px-6 text-center border-t border-cyan-900/30">
        <div className="max-w-4xl mx-auto space-y-6">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
            Flux Studio
          </h3>
          <p className="text-gray-400">
            © 2026 Flux Studio. Crafting the future, one pixel at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
