import { useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import "./SearchBar.css"

function SearchBar(){
    return(
<div className="search">
    <div className="heading">
        <h2>Find Your Dream Job</h2>
        
    </div>
    <div className="search-bar">
        <BsSearch className="BsSearch" />
        <input type="text" placeholder="job-title"></input>
    </div>
    <div className="search-input">
         <FaLocationDot className="FaLocationDot"/>
          <input
            type="text"
            placeholder="City, country or remote"
          />
        </div>
        <button type="search" >Search</button>
</div>
    )
}
export default SearchBar;