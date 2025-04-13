import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class CtaV3 extends Component {

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'

    return <section className="cta-four  go-top">
			  <div className="container">
			    <div className="block-title-two">
			      <h3>Start Your Project Right with a Detailed Website Evaluation</h3>
			      <span style={{fontSize:"20px"}}>Specializing in Shopify Stores, Webflow Development, and Custom Code Solutions</span>
			    </div>{/* /.block-title-two */}
			    <div className="cta-four__btn-block">
			      <Link to="/contact" className="cta-four__btn"><i className="far fa-envelope" />Contact Us</Link>
			      <a href="https://wa.me/447940954749" target='_blank' className="cta-four__btn" style={{backgroundColor:"#25D366"}}><i className="fab fa-whatsapp" />Chat with Us on WhatsApp</a>
			    </div>{/* /.cta-four__btn-block */}
			  </div>{/* /.container */}
			</section>	

        }
	}

export default CtaV3