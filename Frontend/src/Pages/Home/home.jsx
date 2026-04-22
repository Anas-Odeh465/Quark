import NavBar from "../../Components/Layout/Navigation";
import Hero from "../../Components/Hero/hero";
import About from "../../Components/About/about";
import Footer from "../../Components/Layout/Footer";

export default function HomePage(){
    return(
       <div>
            <NavBar/>
            <Hero/>
            <About/>
            
            <Footer/>
       </div>
    );
}