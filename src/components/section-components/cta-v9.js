import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class CtaV9 extends Component {

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'

    return <section className="cta-two cta-two__about-page  go-top" style={{backgroundImage: 'url('+publicUrl+'assets/images/backgrounds/back3.jpg)'}}>
              <div className="container text-center">
                <h3>Our Business Advisors <br />
                  Always Help You</h3>
                <Link to="/contact" className="thm-btn">Contact us <i className="fa fa-angle-double-right" /></Link>{/* /.thm-btn */}
              </div>{/* /.container */}
            </section>

        }
	}

export default CtaV9