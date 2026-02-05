import React from 'react'
import swiggy from "../images/swiggy.webp"
import zomato from "../images/zomato.webp"
import kfc from "../images/kfc_png.webp"
const Hero = () => {
  return ( 
    <div className='hero'>
        <div className="left">
            <span className='title'>TASTE THE BEST KFC CHICKEN</span>
            <p>kentucky Fried Chicken (KFC), founded by Harland Sanders in 1930, is a 
                globally recognized fast-food chain renowned for its signature fried 
                chicken, which is seasoned with a secret blend of 11 herbs and spices 
                developed by Sanders himself. The company's jounery began with a 
                roadside restaurant in Corbin, Kentucky, during the Greate Depression, 
                and it officially launched its franchising model in 1952, marking the 
                beginning of its rapid expansion across the united sates. KFC's 
                iconic brand identify, anchored by the image of Colonel Sanders and 
                marketing strategy, contributing significantly to its widespread 
                recognition and enduring appeal.
            </p>
            <div className="btns">
                <button className="btn1">ORDER NOW</button>
                <button  className="btn2">KFC CHICKEN</button>
            </div>
            <div className="btns">
                <span className="social-1">Also Available On</span>
                <div className="social-icons">
                    <img src={swiggy} alt="" />
                    <img src={zomato} alt="" />
                </div>
            </div>
        </div>
        <div className="right">
            <img src={kfc} alt="" />
            
        </div>
    </div>
  )
}

export default Hero