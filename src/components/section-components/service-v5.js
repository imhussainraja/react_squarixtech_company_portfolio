import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';
import serviceData from "../service-detail/servicedata.json"

class ServiceV5 extends Component {

    render() {

    let publicUrl = process.env.PUBLIC_URL+'/'
    let imagealt = 'image'

    return	<section className="service-two service-two__service-page  go-top">
		  <div className="container">
		    <div className="row">
		      <div className="col-lg-5">
		        <div className="service-two__block">
		          <div className="block-title-two text-left">
		            <p>Our Services</p>
		            <h3>We Offer Exclusive <br /> Service For You</h3>
		          </div>{/* /.block-title-two */}
		          <p>At SQUARIX Technologies, as a leading web development company in London, we transform your ideas into digital excellence swiftly and efficiently</p>
		          <ul className="list-unstyled video-one__list">
		            <li>
		              <i className="far fa-check" />
		              Code-Base Website Development
		            </li>
		            <li>
		              <i className="far fa-check" />
		              Webflow Website Development
		            </li>
		            <li>
		              <i className="far fa-check" />
		              Shopify Store and App Development
		            </li>
		            <li>
		              <i className="far fa-check" />
		              Digital Marketing
		            </li>
		          </ul>{/* /.list-unstyled video-one__list */}
		          {/* <Link to="/service-v2" className="thm-btn">View More <i className="fa fa-angle-double-right" /></Link> */}
		          {/* /.thm-btn */}
		        </div>{/* /.service-two__block */}
		      </div>{/* /.col-lg-5 */}
		      <div className="col-lg-7">
		        <div className="service-two__box-wrap">
		          <div className="row">
		            <div className="col-md-6">
		              <div className="service-two__single js-tilt">
		                <div className="service-two__single-image" style={{backgroundImage: 'url('+publicUrl+'assets/images/backgrounds/service-bg--1.jpg)'}} />
		                {/* /.service-two__single-image */}
		                <div className="service-two__single-inner" >
		                  <i className="fal fa-hand-holding-usd" />
		                  <h3><Link to={`/service-details/${serviceData[0]['service-id']}`}>Website development</Link></h3>
		                  <p>Empower your website's potential with our versatile development solutions</p>
		                  <Link to={`/service-details/${serviceData[0]['service-id']}`} className="service-two__link"><i className="fa fa-long-arrow-alt-right" /></Link>
		                  {/* /.service-two__link */}
		                </div>{/* /.service-two__single-inner */}
		              </div>{/* /.service-two__single */}
		            </div>{/* /.col-md-6 */}
		            <div className="col-md-6">
		              <div className="service-two__single js-tilt">
		                <div className="service-two__single-image" style={{backgroundImage: 'url('+publicUrl+'assets/images/backgrounds/service-bg--1.jpg)'}} />
		                {/* /.service-two__single-image */}
		                <div className="service-two__single-inner">
		                  <i className="fal fa-umbrella-beach" />
		                  <h3><Link to={`/service-details/${serviceData[1]['service-id']}`}>Digital Marketing</Link></h3>
		                  <p>Strategically crafted campaigns to boost your online presence and Targeted advertising that speaks directly to your audience</p>
		                  <Link to={`/service-details/${serviceData[1]['service-id']}`} className="service-two__link"><i className="fa fa-long-arrow-alt-right" /></Link>
		                  {/* /.service-two__link */}
		                </div>{/* /.service-two__single-inner */}
		              </div>{/* /.service-two__single */}
		            </div>{/* /.col-md-6 */}
		            <div className="col-md-6">
		              <div className="service-two__single js-tilt">
		                <div className="service-two__single-image" style={{backgroundImage: 'url('+publicUrl+'assets/images/backgrounds/service-bg--1.jpg)'}} />
		                {/* /.service-two__single-image */}
		                <div className="service-two__single-inner">
		                  <i className="fal fa-paper-plane" />
		                  <h3><Link to={`/service-details/${serviceData[3]['service-id']}`}>Shopify Store</Link></h3>
		                  <p>Unlock Your E-commerce Potential. Begin Your Journey with Shopify Store Development</p>
		                  <Link to={`/service-details/${serviceData[3]['service-id']}`} className="service-two__link"><i className="fa fa-long-arrow-alt-right" /></Link>
		                  {/* /.service-two__link */}
		                </div>{/* /.service-two__single-inner */}
		              </div>{/* /.service-two__single */}
		            </div>{/* /.col-md-6 */}
		            <div className="col-md-6">
		              <div className="service-two__single js-tilt">
		                <div className="service-two__single-image" style={{backgroundImage: 'url('+publicUrl+'assets/images/backgrounds/service-bg--1.jpg)'}} />
		                {/* /.service-two__single-image */}
		                <div className="service-two__single-inner">
		                  <i className="fal fa-chart-network" />
		                  <h3><Link to={`/service-details/${serviceData[2]['service-id']}`}>Branding</Link></h3>
		                  <p>Your brand's essence is the cornerstone of our design process</p>
		                  <Link to={`/service-details/${serviceData[2]['service-id']}`} className="service-two__link"><i className="fa fa-long-arrow-alt-right" /></Link>
		                  {/* /.service-two__link */}
		                </div>{/* /.service-two__single-inner */}
		              </div>{/* /.service-two__single */}
		            </div>{/* /.col-md-6 */}
		          </div>{/* /.row */}
		        </div>{/* /.service-two__box-wrap */}
		      </div>{/* /.col-lg-7 */}
		    </div>{/* /.row */}
		  </div>{/* /.container */}
		</section>

        }
}

export default ServiceV5