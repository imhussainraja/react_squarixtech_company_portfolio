import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class CtaV13 extends Component {

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'

    return <section className="cta-one  go-top" style={{marginTop:"20px"}}>
		  <div className="container">
		    <div className="inner-container wow fadeInUp" data-wow-duration="1500ms">
		      <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
		        <h3>Build Your Business</h3>
		        <p>Embark on the journey of 'Building Your Business' – where every step leads to growth and success!</p>
		      </div>{/* /.cta-one__left */}
		    </div>{/* /.inner-container */}
		  </div>{/* /.container */}
		</section>

        }
}

export default CtaV13