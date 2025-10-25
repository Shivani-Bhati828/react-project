import React, { createElement, useRef } from "react";
import {Link , Outlet} from "react-router-dom" ;
import './main.css';
import Group from "./Group.png";
import Group2 from "./Group2.png";
import Frame from './Frame.png';
import Frame1 from './Frame1.png';
import { type } from "@testing-library/user-event/dist/type";
function Data(){
     const fileinput = useRef(null);
     const container = useRef(null);
     const imagecontainer =useRef(null);
     let index=0;
    //  const imageslider =document.querySelectorAll('.image-container');
     function left(){
        index--;
        updateslider();
     }
      function right(){
        index++;
        updateslider();
     }

     function updateslider(){
        const totalimg =imagecontainer.current.children.length;
        const visibleimg =3;

        if (index > totalimg -visibleimg) {
            index = totalimg - visibleimg;
        }
        if(index <0 ){
            index =0;
        }
        const translateX = -index*320;
        imagecontainer.current.style.transform =`translateX(${translateX}px)`;
     }

    function add(){
       fileinput.current.click();
       
    }
    const handlefile =  (event)=> {
        const file = event.target.files[0];
        if(file){
            const url =URL.createObjectURL(file);
            const card =document.createElement("div");
            card.className="img-card";
            const img =document.createElement("img");
            img.src=url;
            img.style.width = "100%"; 
            img.style.height = "100%";
            img.style.objectFit = "cover";
            img.style.borderRadius ="24px";
            img.style.display ="flex";

            card.append(img);
            imagecontainer.current.appendChild(card);
        }
    };


    return(
        <>

        <div className="body">
            <div className="left"></div>
            <div className="right">
               <img src={Frame} className="image"/>
               <img src={Frame1} className="image-1"/>
            </div>
                <div id="navbar">
                  <span><Link to="/about">About Me</Link></span>
                 <span><Link to="/experience">Experiences</Link></span>
                <span><Link to="/recommended">Recommended</Link></span>
                </div>

            <div className="content" >
                 <Outlet />
            </div>
            <div className="first-right">
            <img src={Frame} className="image"/>            
            <img src={Frame1} className="image-1"/> 
          
            </div>
            
            <div className="second-right">
             <button id="button">Gallery</button>
              <button onClick={left} id="left-arrow"> <img src={Group} id="img"  /></button>
            <button onClick={right} id="right-arrow"><img src={Group2} id="img-1" />    </button>  
            <div className="container" ref={container}>
                <div className="image-container" ref={imagecontainer}></div>
                </div>   
            </div>
            <input type="file" ref={fileinput} accept="image/*" style={{display:"none" }} onChange={handlefile}></input>
             <button onClick={add} id="button-1">+ ADD IMAGE</button>
            <div className="line"></div>
            <div className="line-1"></div>
            
      
        </div>
        
        </>
    )
}

export default Data;