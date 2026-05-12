// CSS 
import './App.css';
// import react-router-dom components 
import { Outlet } from "react-router-dom";
// import Navbar component 
import Navbar from "./components/Navbar/Navbar";
// import Footer component
import Footer from "./components/Footer/Footer";

// Toastify Components and CSS
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className='App'>
      <ToastContainer autoClose={3000} />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default App;
