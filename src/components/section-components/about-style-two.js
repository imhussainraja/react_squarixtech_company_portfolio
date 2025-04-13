import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class AboutStyleTwo extends Component {

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'
        let imagealt = 'image'

    return <section className="about-two  go-top">
		  <img src={publicUrl+"assets/images/shapes/about-two-bg.png"} alt={ imagealt } className="about-two__bg" />
		  <div className="container">
		    <img src={publicUrl+"assets/images/resources/image6.png"} alt={ imagealt } className="about-two__moc" />
		    <div className="row">
		      <div className="col-lg-6">
		        <div className="about-two__content">
		          <div className="block-title text-left">
		            <p><span>What We Do</span></p>
		            <h3>We Offer Best Solution <br /> For Your Business</h3>
		            <div className="block-title__line" />{/* /.block-title__line */}
		          </div>{/* /.block-title */}
		          <p>SQUARIX Technologies delivers tailored digital solutions that drive success. As a leading digital marketing agency in London, we specialize in code-base and  no-code web development and strategic digital marketing to enhance your online presence and optimize your digital operations.</p>
		          <div className="about-two__box">
		            <div className="about-two__box-icon">
		              <i className="far fa-leaf" />
		            </div>{/* /.about-two__box-icon */}
		            <div className="about-two__box-content">
		              <h3>Manage Your Project </h3>
		              <p>Streamline your project management with Frixum Technologies. Our team offers expert guidance and support, ensuring your digital projects are executed flawlessly, on time, and aligned with your business objectives.</p>
		            </div>{/* /.about-two__box-content */}
		          </div>{/* /.about-two__box */}
		          <div className="about-two__box">
		            <div className="about-two__box-icon">
		              <i className="far fa-laptop-code" />
		            </div>{/* /.about-two__box-icon */}
		            <div className="about-two__box-content">
		              <h3>Website Development Solutions</h3>
		              <p>Boost your online brand with our website development services. We customize solutions using both coding and simple tools to fit different needs. Whether you're just starting out or have been around for a while, we make your website user-friendly and engaging with our customized coding and easy-to-use platforms.</p>
		            </div>{/* /.about-two__box-content */}
		          </div>{/* /.about-two__box */}
		        </div>{/* /.about-two__content */}
		      </div>{/* /.col-lg-6 */}
		    </div>{/* /.row */}
		  </div>{/* /.container */}
		</section>


        }
}

export default AboutStyleTwo