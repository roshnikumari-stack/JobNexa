import { useState } from "react";
import "./Hero.css"

function Hero(){
    return(
       <div
  id="carouselExampleAutoplaying"
  className="carousel slide"
  data-bs-ride="carousel"
  data-bs-interval="3500"
>
  <div className="carousel-inner">
    <div className="carousel-item active">
        
      <img src="https://png.pngtree.com/thumb_back/fh260/background/20250329/pngtree-modern-executive-office-desk-with-wooden-aesthetic-image_17153527.jpg" class="d-block w-100 rounded-5" alt="slide1" style={{height:"500px",width:"100%"}}>
      </img>

  <div className="carousel-caption">
    <h1>
      Find Your <span>Dream Job</span>
    </h1>

    <p>
      Discover opportunities that match your skills
      and build your future with JobNexa.
    </p>
  </div>
     
    </div>
    <div className="carousel-item">
    
  <img src="https://thumbs.dreamstime.com/b/hand-reaching-golden-key-word-success-black-background-digital-human-toward-glowing-labeled-dark-conceptual-image-488536916.jpg"  className="d-block w-100 rounded-5" alt="slide2" style={{height:"500px",width:"100%"}}></img>
  
  <div className="carousel-caption">
    <h1>
     Your <span>Career</span> Has No <span>Borders</span>
    </h1>

    <p>
      Discover exciting opportunities from companies around the world.
    </p>
  </div>
    </div>
    <div className="carousel-item">
      <img src="https://img.magnific.com/premium-photo/long-career-long-way-success-concept-with-man-blue-suit-climbs-dark-stairs-illuminated-from-abstract-dark-foggy-background_670147-32205.jpg?semt=ais_hybrid&w=740&q=80" className="d-block w-100 rounded-5" alt="slide3" style={{height:"500px",width:"100%"}}></img>
      
  <div className="carousel-caption">
    <h1>
      Build The <span>Future</span> You Deserve
    </h1>

    <p>
    Take the next step towards your professional goals.
    </p>
  </div>
    </div>
  </div>
  <div className="d-flex justify-content-between align-items-center">
    <div className="carousel-indicators">
      <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
      <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1" aria-label="Slide 2"></button>
      <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>
    <div>
      <button className="btn-icon btn-sm carousel-control-play-pause" type="button" data-bs-target="#carouselExampleAutoplaying" aria-label="Pause" data-bs-pause-label="Pause" data-bs-play-label="Play">
        <span className="carousel-icon-pause" aria-hidden="true"></span>
        <span className="carousel-icon-play" aria-hidden="true"></span>
      </button>
      <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
        <span className="carousel-icon-prev" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
        <span className="carousel-icon-next" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  </div>
</div>
    )
}
export default Hero;