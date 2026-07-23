import './App.css';
import About from './components/About';
import Contact from './components/Contact';

import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Project from './components/Project';

import Skills from './components/Skills';

const App = () => {
  
   return (
    <div  >
      {/* <Demo/> */}
      <Header />
      <Hero/>
      <About/> 
      <Skills/>
      <Project/> 
      <Contact/>
      <Footer/>
    </div>
    
    
  )
}

export default App