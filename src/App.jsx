import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';

function App() {
  return (
    <div className="bg-dark min-h-screen text-text-primary selection:bg-accent/30 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <Gallery />
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/5 py-12 px-6 md:px-12 mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Let's create something amazing.</h2>
          <p className="text-text-secondary mb-8">Currently open for new opportunities and freelance projects.</p>
          <a href="mailto:hello@example.com" className="inline-block bg-accent text-white font-medium px-8 py-4 rounded-full hover:bg-orange-600 transition-colors shadow-[0_0_20px_rgba(249,115,22,0.4)]">
            Get in touch
          </a>
          
          <div className="mt-16 text-text-secondary text-sm flex justify-between items-center border-t border-white/5 pt-8">
            <p>&copy; {new Date().getFullYear()} StudioX. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="https://instagram.com/mangrydho" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Behance</a>
              <a href="#" className="hover:text-white transition-colors">Dribbble</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
