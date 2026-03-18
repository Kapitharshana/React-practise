
import './App.css'
import Navbar from './navbar';
import Course from './Course';
import Footer from './Footer';
import HTM from "./assets/HTML.png";
import CSS from "./assets/CSS.webp";


function App() {
  return (
    <>
    <Course  price={100}  image={HTM} rate={4.5} show="true" />
    <Course name="CSS for middle" price={200} image={CSS} rate={3.5} show={true}/>
    <Course name="HTML for advanced " show={true}/>
   </>
  );
}

export default App