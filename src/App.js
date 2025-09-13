import './App.css';
import Navbar from './Componet/NavigationBar.js';
import Hero from './Componet/Hero.js';
import Investor from './Componet/Investor.js'
import SearchBox from './Componet/SearchBox.js';
import Main from './Componet/Main.js';
import Course  from './Componet/Course.js';
import Testimonial from './Componet/Testimonial.js';
import GetInTouch from './Componet/GetInTouch.js';
import Footer from './Componet/Footer.js';



function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Investor />
      <SearchBox />
      <Main />
      <Course />
      <Testimonial />
      <GetInTouch />
      <Footer />
      

    </div>
  );
}

export default App;
