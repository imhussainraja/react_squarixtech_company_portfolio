import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class AboutV6 extends Component {

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'
        let imagealt = 'image'

    return <section className="about-three about-three__about-page  go-top">
			  <div className="container">
			    <div className="row">
			      <div className="col-xl-6">
			        <div className="about-three__content">
			          <div className="block-title-two text-left">
			            <p>What we do</p>
			            <h3>Marketing Is Our <br /> Professional Business </h3>
			          </div>{/* /.block-title-two */}
			          <p>SQUARIX Technologies specializes in impactful digital marketing, turning your business goals into success stories through expert strategies in SEO, social media, and beyond. We're your partners in elevating your brand in the digital domain.</p>
			          <h4>Started With Us</h4>
			          <p>Begin your journey to digital prominence with SQUARIX Technologies. We align our marketing prowess with your business vision to deliver results that matter. Join us to set your brand on a path of continuous growth and digital innovation.</p>
			          <Link to="/service" className="thm-btn about-three__btn">Read More <i className="fa fa-angle-double-right" /></Link>
			          {/* /.thm-btn about-three__btn */}
			        </div>{/* /.about-three__content */}
			      </div>{/* /.col-lg-6 */}
			      <div className="col-xl-6 d-flex justify-content-center">
			        <div className="video-one__box">
			          <img src={publicUrl+"assets/images/video/videoback1.png"} alt={ imagealt } />
			          <a href="https://www.youtube.com/watch?v=Nlv9vbPAHgo" className="video-popup video-one__btn"><i className="fa fa-play" /></a>{/* /.video-popup video-one__btn */}
			        </div>{/* /.video-one__box */}
			      </div>{/* /.col-lg-6 */}
			    </div>{/* /.row */}
			  </div>{/* /.container */}
			</section>
        }
}

export default AboutV6