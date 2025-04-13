import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';

class TestimonialOne extends Component {

	    componentDidMount() {

	    const $ = window.$;
	    
	        if($('.js-tilt').length) {
		        $('.js-tilt').tilt({
		            maxTilt: 20,
		            perspective:700, 
		            glare: true,
		            maxGlare: .3
		        })
		    }

		    if ($('.thm__owl-carousel').length) {
            $('.thm__owl-carousel').each(function () {
                var Self = $(this);
                var carouselOptions = Self.data('options');
                var carouselPrevSelector = Self.data('carousel-prev-btn');
                var carouselNextSelector = Self.data('carousel-next-btn');
                var thmCarousel = Self.owlCarousel(carouselOptions);
                if (carouselPrevSelector !== undefined) {
                    $(carouselPrevSelector).on('click', function () {
                        thmCarousel.trigger('prev.owl.carousel');
                        return false;
                    });
                }
                if (carouselNextSelector !== undefined) {
                    $(carouselNextSelector).on('click', function () {
                        thmCarousel.trigger('next.owl.carousel');
                        return false;
                    });
                }
            });
        }
	  }

    render() {

        let publicUrl = process.env.PUBLIC_URL+'/'
        let imagealt = 'image'

    return  <section className="testimonials-one">
			  <div className="container">
			    <div className="testimonials-one__top">
			      <div className="block-title text-left">
			        <p><span>Clients Say</span></p>
			        <h3>know Everything About <br /> Professional Skills</h3>
			        <div className="block-title__line" />{/* /.block-title__line */}
			      </div>{/* /.block-title */}
			      <div className="testimonials-one__carousel-btn__wrap">
			        <a href="#" className="testimonials-one__carousel-btn-left"><i className="fa fa-angle-double-left" /></a>
			        <a href="#" className="testimonials-one__carousel-btn-right"><i className="fa fa-angle-double-right" /></a>
			      </div>{/* /.testimonials-one__carousel-btn__wrap */}
			    </div>{/* /.testimonials-one__top */}
			    <div className="testimonials-one__arrow-decor-wrap">
			      <i className="fa fa-angle-right" />
			      <i className="fa fa-angle-right" />
			      <i className="fa fa-angle-right" />
			      <i className="fa fa-angle-right" />
			    </div>{/* /.testimonials-one__arrow-decor-wrap */}
			    <div className="testimonials-one__carousel owl-carousel thm__owl-carousel owl-theme" data-carousel-prev-btn=".testimonials-one__carousel-btn-left" data-carousel-next-btn=".testimonials-one__carousel-btn-right" data-options="{&quot;loop&quot;: true, &quot;margin&quot;: 65, &quot;stagePadding&quot;: 50, &quot;items&quot;: 3, &quot;smartSpeed&quot;: 700, &quot;autoplay&quot;: true, &quot;autoplayTimeout&quot;: 7000, &quot;nav&quot;: false, &quot;dots&quot;: false, &quot;responsive&quot;: { &quot;0&quot;: { &quot;items&quot;: 1, &quot;stagePadding&quot;: 20 }, &quot;1199&quot;: { &quot;items&quot;: 2 }, &quot;1200&quot;: { &quot;items&quot;: 3 } }}">
			      <div className="item">
			        <div className="testimonials-one__single">
			          <div className="testimonials-one__image">
			            <img src={publicUrl+"assets/images/brand/brand1.png"} alt={ imagealt } className='testimonials-one__image-inner'/>
			          </div>{/* /.testimonials-one__image */}
			          <div className="testimonials-one__content">
			            <p>Choosing this marketing agency was one of the best decisions we made for our company. Their creativity and professionalism shine through in every campaign.</p>
			            <h3>Emily Rodriguez</h3>
			            <span>CEO &amp; Founder</span>
			            <i className="fa fa-quote-right testimonials-one__qoute-icon" />
			          </div>{/* /.testimonials-one__content */}
			        </div>{/* /.testimonials-one__single */}
			      </div>{/* /.item */}
			      <div className="item">
			        <div className="testimonials-one__single">
			          <div className="testimonials-one__image">
			            <img src={publicUrl+"assets/images/brand/brand3.webp"} alt={ imagealt } className='testimonials-one__image-inner'/>
			          </div>{/* /.testimonials-one__image */}
			          <div className="testimonials-one__content">
			            <p>Amazing experience with this marketing agency! They completely transformed our online presence, exceeding our expectations. Their attention to detail and commitment to our success made all the difference. Highly recommend!</p>
			            <h3>Raj Patel</h3>
			            <span>Founder</span>
			            <i className="fa fa-quote-right testimonials-one__qoute-icon" />
			          </div>{/* /.testimonials-one__content */}
			        </div>{/* /.testimonials-one__single */}
			      </div>{/* /.item */}
			      <div className="item">
			        <div className="testimonials-one__single">
			          <div className="testimonials-one__image">
			            <img src={publicUrl+"assets/images/brand/brand5.svg"} alt={ imagealt } className='testimonials-one__image-inner'/>
			          </div>{/* /.testimonials-one__image */}
			          <div className="testimonials-one__content">
			            <p>Incredible work by this marketing agency! They helped us reach our target audience effectively, increasing our sales and brand visibility. Such a pleasure to work with their talented team!</p>
			            <h3>Sarah Johnson</h3>
			            <span>CEO &amp; Founder</span>
			            <i className="fa fa-quote-right testimonials-one__qoute-icon" />
			          </div>{/* /.testimonials-one__content */}
			        </div>{/* /.testimonials-one__single */}
			      </div>{/* /.item */}
			      <div className="item">
			        <div className="testimonials-one__single">
			          <div className="testimonials-one__image">
			            <img src={publicUrl+"assets/images/brand/brand6.svg"} alt={ imagealt } className='testimonials-one__image-inner'/>
			          </div>{/* /.testimonials-one__image */}
			          <div className="testimonials-one__content">
			            <p>Choosing Squarix Technologies for our SEO and PPC campaigns was the best decision. Their strategic approach drove our traffic and conversions significantly. Their team is knowledgeable, transparent, and results-oriented.</p>
			            <h3>David R.</h3>
			            <span>Manager</span>
			            <i className="fa fa-quote-right testimonials-one__qoute-icon" />
			          </div>{/* /.testimonials-one__content */}
			        </div>{/* /.testimonials-one__single */}
			      </div>{/* /.item */}
			      <div className="item">
			        <div className="testimonials-one__single">
			          <div className="testimonials-one__image">
			            <img src={publicUrl+"assets/images/brand/brand7.svg"} alt={ imagealt } className='testimonials-one__image-inner'/>
			          </div>{/* /.testimonials-one__image */}
			          <div className="testimonials-one__content">
			            <p>We were impressed with Squarix swift and efficient web development process. They brought our vision to life with a stunning, user-friendly website. Their attention to detail and commitment to excellence is evident in their work.</p>
			            <h3>Jamshid Hassan</h3>
			            <span>Founder</span>
			            <i className="fa fa-quote-right testimonials-one__qoute-icon" />
			          </div>{/* /.testimonials-one__content */}
			        </div>{/* /.testimonials-one__single */}
			      </div>{/* /.item */}
			    </div>{/* /.testimonials-one__carousel owl-carousel thm__owl-carousel owl-theme */}
			  </div>{/* /.container */}
			</section>
			  

        }
}

export default TestimonialOne