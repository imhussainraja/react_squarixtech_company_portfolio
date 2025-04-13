import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class AboutPage extends Component {

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'
        let imagealt = 'image'

    return	<section className="service-two service-two__service-page service-two__about-page  go-top">
			  <div className="container">
			    <div className="row">
			      <div className="col-lg-6">
			        <div className="service-two__image">
			          <img src={publicUrl+"assets/images/backgrounds/back2.jpg"} alt={ imagealt } className='about-us-image'/>
			        </div>{/* /.service-two__image */}
			      </div>{/* /.col-lg-6 */}
			      <div className="col-lg-6">
			        <div className="service-two__block">
			          <div className="block-title-two text-left">
			            <p>about us</p>
			            <h3>Exclusive Agency To <br /> Provide Solution</h3>
			          </div>{/* /.block-title-two */}
			          <p>At SQUARIX Technologies, we pride ourselves on being the exclusive agency that delivers cutting-edge solutions tailored to your unique business needs. Our dedicated team of experts leverages the latest in digital marketing and no-code web development to ensure your business meets but exceeds its digital objectives. What we can do for you.</p>
			          <ul className="list-unstyled video-one__list">
			            <li>
			              <i className="far fa-check" />
			              Latest Trends in Code-base and No-Code Web Development
			            </li>
			            <li>
			              <i className="far fa-check" />
			              Boosting Engagement with Digital Marketing Innovations
			            </li>
			            <li>
			              <i className="far fa-check" />
			              Optimizing Your Website for Peak Performance
			            </li>
			            <li>
			              <i className="far fa-check" />
			              Streamlining Collaboration in Remote Teams
			            </li>
			          </ul>{/* /.list-unstyled video-one__list */}
			          <Link to="/service" className="thm-btn">Read More <i className="fa fa-angle-double-right" /></Link>
			          {/* /.thm-btn */}
			        </div>{/* /.service-two__block */}
			      </div>{/* /.col-lg-5 */}
			    </div>{/* /.row */}
			  </div>{/* /.container */}
			</section>



        }
}

export default AboutPage