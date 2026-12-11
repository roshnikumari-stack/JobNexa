
import { useEffect } from "react";

import "./Categories.css";
import Aos from "aos";

function Cards() {
 useEffect(()=>{
    Aos.init({
        duration:1000,
        once:true
    })
 },[])
  return (
  
    <div className="cards">

      <div className="card" data-aos="fade-up" data-aos-delay="0">
        <div className="card-body" >
          <h4 className="card-title">Technology</h4>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdQX-L537MgyYgtl3M7w0v8A_IJUGYlkpa6u8QbXaeKUtpkTvxjNbkMX7c&s=10" alt="Technology" />
          <h6 className="card-subtitle">Software Development & IT</h6>
          <a href="#">Explore Jobs</a>
        </div>
      </div>

      <div className="card"  data-aos="fade-down" data-aos-delay="0">
        <div className="card-body" >
          <h4 className="card-title">Finance</h4>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfnSVlp-vpKUyabA47BjNPnJw07z7EZI0tXVUsg_-5RA&s=10" alt="Finance" />
          <h6 className="card-subtitle">Banking & Accounting</h6>
          <a href="#">Explore Jobs</a>
        </div>
      </div>

      <div className="card" data-aos="fade-right" data-aos-delay="0">
        <div className="card-body">
          <h4 className="card-title">Marketing</h4>
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600" alt="Marketing" />
          <h6 className="card-subtitle">Digital Marketing & Sales</h6>
          <a href="#">Explore Jobs</a>
        </div>
      </div>

      <div className="card" data-aos="fade-left" data-aos-delay="0">
        <div className="card-body">
          <h4 className="card-title">Healthcare</h4>
          <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600" alt="Healthcare" />
          <h6 className="card-subtitle">Medical & Nursing</h6>
          <a href="#">Explore Jobs</a>
        </div>
      </div>

      <div className="card" data-aos="fade-up-right" data-aos-delay="0">
        <div className="card-body">
          <h4 className="card-title">Design</h4>
          <img src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600" alt="Design" />
          <h6 className="card-subtitle">UI/UX & Graphic Design</h6>
          <a href="#">Explore Jobs</a>
        </div>
      </div>

      <div className="card" data-aos="fade-up-left" data-aos-delay="0">
        <div className="card-body">
          <h4 className="card-title">Education</h4>
          <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600" alt="Education" />
          <h6 className="card-subtitle">Teaching & Training</h6>
          <a href="#">Explore Jobs</a>
        </div>
      </div>

    </div>
   
  );
}

export default Cards;
