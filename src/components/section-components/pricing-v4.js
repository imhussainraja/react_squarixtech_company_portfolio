import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class PricingV4 extends Component {

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'
        let imagealt = 'image'

    return  <section className="pricing-one pricing-one__pricing-page">
        <div className="container">
          <div className="pricing-one__block">
            <div className="block-title-two text-left">
              <p>get a quote</p>
              <h3>Don't Hesitate To Contact <br /> With Us Get A Call</h3>
            </div>{/* /.block-title-two */}
            <div className="pricing-one__btn-block">
              <ul className="list-unstyled nav nav-tabs">
                <li className="nav-item">
                  <a href="#monthly" className="nav-link active" data-toggle="tab">Monthly</a>
                </li>{/* /.nav-item */}
                {/* <li className="nav-item">
                  <a href="#yearly" className="nav-link " data-toggle="tab">Yearly</a>
                </li> */}
                {/* /.nav-item */}
              </ul>{/* /.list-unstyled nav nav-tabs */}
            </div>{/* /.pricing-one__btn-block */}
          </div>{/* /.pricing-one__block */}
          <div className="tab-content">
            <div className="tab-pane show active  animated fadeInUp" id="monthly">
              <div className="row">
                <div className="col-lg-4">
                  <div className="pricing-one__single">
                    <div className="pricing-one__inner">
                    <span className="pricing-one__corner-ribbon">25% off</span>
                      <img src={publicUrl+"assets/images/shapes/pricing-i-1-1.png"} alt={ imagealt } />
                      <div className="pricing-one__top">
                        <h3>Startup</h3>
                        <div className='pricing-v-flex'>
                        <p><span>£</span>99.99</p>
                        <div className='discount-price'><span>£</span>120</div>
                        </div>
                      </div>{/* /.pricing-one__top */}
                      <ul className="pricing-one__list list-unstyled">
                        <li><i className="far fa-check" />Website-Mangement</li>
                        <li><i className="far fa-check" />On-Page SEO</li>
                        <li><i className="far fa-check" />2X Blog Post</li>
                        <li><i className="far fa-check" />1X Social Profile Managemet</li>
                        <li><i className="far fa-check" />8X Social Media Post</li>
                        <li><i className="far fa-check" />Monthly Report</li>
                      </ul>{/* /.pricing-one__list list-unstyled */}
                      <Link to="/contact" className="thm-btn pricing-one__btn">Choose Plan <i className="fa fa-angle-double-right" /></Link>{/* /.thm-btn pricing-one__btn */}
                    </div>{/* /.pricing-one__inner */}
                  </div>{/* /.pricing-one__single */}
                </div>{/* /.col-lg-4 */}
                <div className="col-lg-4">
                  <div className="pricing-one__single">
                    <div className="pricing-one__inner">
                      <span className="pricing-one__corner-ribbon">25% off</span>
                      {/* /.pricing-one__corner-ribbon */}
                      <img src={publicUrl+"assets/images/shapes/pricing-i-1-2.png"} alt={ imagealt } />
                      <div className="pricing-one__top">
                        <h3>Regular</h3>
                        <div className='pricing-v-flex'>
                        <p><span>£</span>120</p>
                        <div className='discount-price'><span>£</span>150</div>
                        </div>
                      </div>{/* /.pricing-one__top */}
                      <ul className="pricing-one__list list-unstyled">
                        <li><i className="far fa-check" />Website-Mangement</li>
                        <li><i className="far fa-check" />On-Page SEO</li>
                        <li><i className="far fa-check" />Off-Page SEO</li>
                        <li><i className="far fa-check" />3X Blog Post</li>
                        <li><i className="far fa-check" />2X Social Profiles Managemet</li>
                        <li><i className="far fa-check" />12X Social Media Post</li>
                        <li><i className="far fa-check" />Monthly Report</li>
                        <li><i className="far fa-check" />Competor Analysis</li>
                        <li><i className="far fa-check" />Social Media Setup</li>
                        <li><i className="far fa-check" />Google My Business Setup</li>
                        <li><i className="far fa-check" />Google Analytic Setup</li>
                        <li><i className="far fa-check" />Google Search Console Setup</li>
                      </ul>{/* /.pricing-one__list list-unstyled */}
                      <Link to="/contact" className="thm-btn pricing-one__btn">Choose Plan <i className="fa fa-angle-double-right" /></Link>{/* /.thm-btn pricing-one__btn */}
                    </div>{/* /.pricing-one__inner */}
                  </div>{/* /.pricing-one__single */}
                </div>{/* /.col-lg-4 */}
                <div className="col-lg-4">
                  <div className="pricing-one__single">
                    <div className="pricing-one__inner">
                    <span className="pricing-one__corner-ribbon">25% off</span>
                      <img src={publicUrl+"assets/images/shapes/pricing-i-1-3.png"} alt="pricing" />
                      <div className="pricing-one__top">
                        <h3>Premium</h3>
                        <div className='pricing-v-flex'>
                        <p><span>£</span>200</p>
                        <div className='discount-price'><span>£</span>270</div>
                        </div>
                      </div>{/* /.pricing-one__top */}
                      <ul className="pricing-one__list list-unstyled">
                        <li><i className="far fa-check" />Website-Mangement</li>
                        <li><i className="far fa-check" />On-Page SEO</li>
                        <li><i className="far fa-check" />off-Page SEO</li>
                        <li><i className="far fa-check" />5X Blog Post</li>
                        <li><i className="far fa-check" />Unlimited Social Profiles Management</li>
                        <li><i className="far fa-check" />25X Social Media Post</li>
                        <li><i className="far fa-check" />Monthly Report</li>
                        <li><i className="far fa-check" />Competitor Analysis</li>
                        <li><i className="far fa-check" />Social Media Setup</li>
                        <li><i className="far fa-check" />Social Profile</li>
                        <li><i className="far fa-check" />Google My Business Setup</li>
                        <li><i className="far fa-check" />Google Analytic Setup</li>
                        <li><i className="far fa-check" />SSL Setup</li>
                        <li><i className="far fa-check" />Content Creation</li>
                        <li><i className="far fa-check" />Facebook Ads Setup</li>
                        <li><i className="far fa-check" />Google Ads Setup</li>
                      </ul>{/* /.pricing-one__list list-unstyled */}
                      <Link to="/contact" className="thm-btn pricing-one__btn">Choose Plan <i className="fa fa-angle-double-right" /></Link>{/* /.thm-btn pricing-one__btn */}
                    </div>{/* /.pricing-one__inner */}
                  </div>{/* /.pricing-one__single */}
                </div>{/* /.col-lg-4 */}
              </div>{/* /.row */}
            </div>{/* /.tab-pane fade in active */}
            <div className="tab-pane animated fadeInUp " id="yearly">
              <div className="row">
                <div className="col-lg-4">
                  <div className="pricing-one__single">
                    <div className="pricing-one__inner">
                      <img src={publicUrl+"assets/images/shapes/pricing-i-1-1.png"} alt={ imagealt } />
                      <div className="pricing-one__top">
                        <h3>Startup</h3>
                        <p><span>$</span>69.99</p>
                      </div>{/* /.pricing-one__top */}
                      <ul className="pricing-one__list list-unstyled">
                        <li><i className="far fa-check" />50GB Bandwidth</li>
                        <li><i className="far fa-check" />Business &amp; Financ Analysing</li>
                        <li><i className="far fa-check" />24 hour support</li>
                        <li><i className="far fa-check" />Customer Managemet</li>
                      </ul>{/* /.pricing-one__list list-unstyled */}
                      <a href="#" className="thm-btn pricing-one__btn">Choose Plan <i className="fa fa-angle-double-right" /></a>{/* /.thm-btn pricing-one__btn */}
                    </div>{/* /.pricing-one__inner */}
                  </div>{/* /.pricing-one__single */}
                </div>{/* /.col-lg-4 */}
                <div className="col-lg-4">
                  <div className="pricing-one__single">
                    <div className="pricing-one__inner">
                      <span className="pricing-one__corner-ribbon">Best</span>
                      {/* /.pricing-one__corner-ribbon */}
                      <img src={publicUrl+"assets/images/shapes/pricing-i-1-2.png"} alt={ imagealt } />
                      <div className="pricing-one__top">
                        <h3>Regular</h3>
                        <p><span>$</span>79.99</p>
                      </div>{/* /.pricing-one__top */}
                      <ul className="pricing-one__list list-unstyled">
                        <li><i className="far fa-check" />50GB Bandwidth</li>
                        <li><i className="far fa-check" />Business &amp; Financ Analysing</li>
                        <li><i className="far fa-check" />24 hour support</li>
                        <li><i className="far fa-check" />Customer Managemet</li>
                      </ul>{/* /.pricing-one__list list-unstyled */}
                      <a href="#" className="thm-btn pricing-one__btn">Choose Plan <i className="fa fa-angle-double-right" /></a>{/* /.thm-btn pricing-one__btn */}
                    </div>{/* /.pricing-one__inner */}
                  </div>{/* /.pricing-one__single */}
                </div>{/* /.col-lg-4 */}
                <div className="col-lg-4">
                  <div className="pricing-one__single">
                    <div className="pricing-one__inner">
                      <img src={publicUrl+"assets/images/shapes/pricing-i-1-3.png"} alt={ imagealt } />
                      <div className="pricing-one__top">
                        <h3>Premium</h3>
                        <p><span>$</span>99.99</p>
                      </div>{/* /.pricing-one__top */}
                      <ul className="pricing-one__list list-unstyled">
                        <li><i className="far fa-check" />50GB Bandwidth</li>
                        <li><i className="far fa-check" />Business &amp; Financ Analysing</li>
                        <li><i className="far fa-check" />24 hour support</li>
                        <li><i className="far fa-check" />Customer Managemet</li>
                      </ul>{/* /.pricing-one__list list-unstyled */}
                      <a href="#" className="thm-btn pricing-one__btn">Choose Plan <i className="fa fa-angle-double-right" /></a>{/* /.thm-btn pricing-one__btn */}
                    </div>{/* /.pricing-one__inner */}
                  </div>{/* /.pricing-one__single */}
                </div>{/* /.col-lg-4 */}
              </div>{/* /.row */}
            </div>
            {/* /.tab-pane fade in active */}
          </div>{/* /.tab-content */}
        </div>{/* /.container */}
      </section>

        }
}

export default PricingV4