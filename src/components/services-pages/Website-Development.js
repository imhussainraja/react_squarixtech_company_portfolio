import React from "react";
import Helmet from "react-helmet";
import Navbar from '../global-components/navbar-v2';
import PageHeader from '../global-components/page-header';
import Video from '../section-components/video-v3';
import Brand from "../section-components/brand-v4";
import Testimonial from '../section-components/testimonial-v2';
import Footer from '../global-components/footer-v2';

const WebsiteDevelopment = () => {
    return (
        <div>
            <Helmet>
                <title>Web Development Services | Squarix - London</title>
                <meta
                    name="description"
                    content="Get professional web development and design services from Squarix. Based in London, we create stunning websites that drive business growth"
                />
                <link
                    rel="canonical"
                    href="https://www.squarixtech.com/service-details/Website-Development"
                />
            </Helmet>
            <Navbar />
            <PageHeader headertitle="Website-Development" Img="back9.png" />
            <>
                <section className="service-details">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 clearfix">
                                <img
                                    src={process.env.PUBLIC_URL + "/assets/images/services/top-section.png"}
                                    alt="Web Design and Development Service"
                                    className="float-right wow fadeInLeft"
                                    data-wow-duration="1500ms"
                                />
                            </div>
                            <div className="col-lg-6">
                                <div className="service-details__content">
                                    <h3>Professional Web Design and Development Services</h3>
                                    <p>
                                        Welcome to Squarix, your trusted partner for professional web design and
                                        development services in London. We specialize in creating stunning,
                                        responsive websites that drive engagement and conversions.
                                    </p>
                                    <p>
                                        Whether you're a startup or an established business, our team of experts is
                                        here to transform your online presence.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <img
                                    src={process.env.PUBLIC_URL + "/assets/images/services/bottom-section.png"}
                                    alt="Web Design and Development Service"
                                    className="wow fadeInRight"
                                    data-wow-duration="1500ms"
                                />
                            </div>
                            <div className="col-lg-6">
                                <div className="service-details__content">
                                    <h3>Our Comprehensive Web Design Services</h3>
                                    <ul className="list-unstyled service-details__list">
                                        <li>
                                            Custom Web Design - Our designs are user-friendly, visually appealing,
                                            and optimized for conversions.
                                        </li>
                                        <li>
                                            Responsive Design - Our responsive designs provide a seamless user
                                            experience across all platforms.
                                        </li>
                                        <li>
                                            UI/UX Design - Our user interface (UI) and user experience (UX) design
                                            services focus on creating intuitive and engaging websites that keep
                                            visitors coming back.
                                        </li>
                                        <li>
                                            E-commerce Design - Our designs include secure payment gateways, easy
                                            navigation, and effective product displays.
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>
            <Video />
            <Brand />
            <Testimonial />
            <Footer />
        </div>
    );
};

export default WebsiteDevelopment;
