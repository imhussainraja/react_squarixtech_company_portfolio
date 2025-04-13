import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Footer_v2 extends Component {

	componentDidMount() {
		const $ = window.$;

		let publicUrl = process.env.PUBLIC_URL + '/'
		const minscript = document.createElement("script");
		minscript.async = true;
		minscript.src = publicUrl + "assets/js/theme.js";

		document.body.appendChild(minscript);

		$('.go-top').find('a').on('click', function () {
			$(window).scrollTop(0);
		});
	}

	render() {

		let publicUrl = process.env.PUBLIC_URL + '/'
		let imgattr = "Footer logo"

		return (
			<div className="site-footer-two  go-top">
				<img src={publicUrl + "assets/images/shapes/footer-shape-2-1.png"} alt={imgattr} className="site-footer-two__shape-1" />
				<img src={publicUrl + "assets/images/shapes/footer-shape-2-2.png"} alt={imgattr} className="site-footer-two__shape-2" />
				<div className="site-footer-two__upper">
					<div className="container">
						<div className="row">
							<div className="col-xl-3 col-lg-6">
								<div className="footer-widget footer-widget__about">
									<Link to="/">
										<img src={publicUrl + "assets/images/frixum/logo2.png"} alt={imgattr} className='footer1-logo'/>
									</Link>
									<p>Welcome to SQUARIX Technologies, your next-generation digital marketing and website development agency in London.</p>
									<div className="footer-widget__social">
										<a href="https://www.facebook.com/squarixtech" target='_blank'><i className="fab fa-facebook-f" /></a>
										<a href="https://www.instagram.com/squarixtech/" target='_blank'><i className="fab fa-instagram" /></a>
									</div>{/* /.footer-widget__social */}
								</div>{/* /.footer-widget footer-widget__about */}
							</div>{/* /.col-lg-3 */}
							<div className="col-xl-3 col-lg-6">
								<div className="footer-widget footer-widget__post">
									<h3 className="footer-widget__title">Recent News</h3>{/* /.footer-widget__title */}
									<div className="footer-widget__post-wrap">
										<div className="footer-widget__post-single">
											<h3><Link to="/blog-list">Everything You Need Know About Alignment In Flexbox</Link></h3>
											<div className="footer-widget__post-meta">
												<Link to="/blog-list">By <span>Shah hussain</span></Link>
												<Link to="/blog-list">Date <span>20 Dec 2022</span></Link>
											</div>{/* /.footer-widget__post-meta */}
										</div>{/* /.footer-widget__post-single */}
										<div className="footer-widget__post-single">
											<h3><Link to="/blog-list">Web Performance For Third Party Scripts: Smashing Cone.</Link></h3>
											<div className="footer-widget__post-meta">
												<Link to="/blog-list">By <span>Shah hussain</span></Link>
												<Link to="/blog-list">Date <span>20 Dec 2022</span></Link>
											</div>{/* /.footer-widget__post-meta */}
										</div>{/* /.footer-widget__post-single */}
									</div>{/* /.footer-widget__post-wrap */}
								</div>{/* /.footer-widget footer-widget__post */}
							</div>{/* /.col-lg-3 */}
							<div className="col-xl-3 col-lg-6">
								<div className="footer-widget footer-widget__links">
									<h3 className="footer-widget__title">Quick Links</h3>{/* /.footer-widget__title */}
									<ul className="footer-widget__links-list list-unstyled">
										<li><Link to="/about">About Us</Link></li>
										<li><Link to="/service">Our Services</Link></li>
										<li><Link to="/about">Setting &amp; Privecy</Link></li>
										<li><Link to="/blog-list">Latest Blog</Link></li>
										<li><Link to="/contact">Get a Quote</Link></li>
									</ul>{/* /.footer-widget__links-list */}
								</div>{/* /.footer-widget footer-widget__post */}
							</div>{/* /.col-lg-3 */}
							<div className="col-xl-3 col-lg-6">
								<div className="footer-widget footer-widget__contact">
									<h3 className="footer-widget__title">Newsletters</h3>{/* /.footer-widget__title */}
									<p>Subscribe our newsletters to get more
										update and many more</p>
									<form action="#" className="footer__mc-form">
										<input type="text" name="s" placeholder="Enter Your Email" />
										<button type="submit"><i className="fa fa-long-arrow-alt-right" /></button>
									</form>{/* /.footer__mc-form */}
									<ul className="footer-widget__contact-list list-unstyled">
										<li>
											<i className="far fa-envelope" />
											<a href="mailto:support@gmail.com">Info@squarixtech.com</a>
										</li>
										<li>
											<i className="far fa-phone" />
											<a href="tel:+447940954749">+44 7940954749</a>
										</li>
									</ul>{/* /.footer-widget__contact-list */}
								</div>{/* /.footer-widget footer-widget__post */}
							</div>{/* /.col-lg-3 */}
						</div>{/* /.row */}
					</div>{/* /.container */}
				</div>{/* /.site-footer-two__upper */}
				<div className="site-footer-two__bottom">
					<div className="container">
						<p>Copyright@2023 <a href="#">SQUARIX Technologies</a>. All Right Reserved.</p>
					</div>{/* /.container */}
				</div>{/* /.site-footer-two__bottom */}
			</div>
		)
	}
}


export default Footer_v2