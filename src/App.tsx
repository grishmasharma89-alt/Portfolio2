import {
  CustomCursor,
  Navbar,
  Hero,
  About,
  CompanyShowcase,
  Projects,
  Skills,
  Contact,
  Footer,
} from './components';

const App = () => {
  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <CompanyShowcase />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;