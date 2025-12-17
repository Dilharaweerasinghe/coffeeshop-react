import react from 'react'
import Navbar from './pages/Navbar';



import Home from './Pages/Home';
import AboutUs from './Pages/AboutUs';
import Menu from './Pages/Menu';
import Services from './Pages/Services';
import Gallery from './Pages/Gallery';
import Contact from './Pages/Contact';
import Footer from './Pages/Footer';


function App() {
  return (
    <div className="App">
      <Navbar /> 
      
      
      <main>
        
        <section id="home">
            <Home />
        </section>
        
        
        <section id="about">
            <AboutUs />
        </section>
        
       <section id="menu">
            <Menu/>
        </section>
        
        <section id="services">
            <Services/>
        </section> 
        
        <section id="gallery">
            <Gallery/>
        </section> 
        
        <section id="contact">
            <Contact/>
        </section> 
      </main>
      
            <Footer/>
        
     
    </div>
  );
}

export default App;


