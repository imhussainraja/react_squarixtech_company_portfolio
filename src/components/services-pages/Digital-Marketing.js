import React from "react";
import Helmet from "react-helmet";
import Navbar from '../global-components/navbar-v2';
import PageHeader from '../global-components/page-header';
import Video from '../section-components/video-v3';
import Brand from "../section-components/brand-v4";
import Testimonial from '../section-components/testimonial-v2';
import Footer from '../global-components/footer-v2';

const DigitalMarketing = () => {
    return (
        <div>
            <Helmet>
                <title>Digital Marketing Services | Leading Agency in London</title>
                <meta
                    name="description"
                    content="Discover top-notch digital marketing services from Squarix in London. We specialize in SEO, social media marketing, online advertising, and more."
                />
                <link
                    rel="canonical"
                    href="https://www.squarixtech.com/service-details/Digital-Marketing"
                />
            </Helmet>
            <Navbar />
            <PageHeader headertitle="Digital-Marketing" Img="back9.png" />
            <>
                <section className="service-details">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 clearfix">
                                <img
                                    src={process.env.PUBLIC_URL + "/assets/images/services/top-section.png"}
                                    alt="Digital Marketing Service"
                                    className="float-right wow fadeInLeft"
                                    data-wow-duration="1500ms"
                                />
                            </div>
                            <div className="col-lg-6">
                                <div className="service-details__content">
                                    <h3>Why Digital Marketing Matters</h3>
                                    <p>
                                        In today’s digital age, having a robust online presence is essential for
                                        business success. Effective digital marketing helps you reach a wider audience,
                                        engage with customers, and convert leads into loyal clients.
                                    </p>
                                    <p>
                                        Here’s why digital marketing is crucial: Increases brand visibility, Enhances
                                        customer engagement, Drives targeted traffic, Improves conversion rates, and
                                        Provides measurable results.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <img
                                    src={process.env.PUBLIC_URL + "/assets/images/services/bottom-section.png"}
                                    alt="Digital Marketing Service"
                                    className="wow fadeInRight"
                                    data-wow-duration="1500ms"
                                />
                            </div>
                            <div className="col-lg-6">
                                <div className="service-details__content">
                                    <h3>Our Comprehensive Digital Marketing Service</h3>
                                    <ul className="list-unstyled service-details__list">
                                        <li>
                                            Search Engine Optimization (SEO) includes On-Page SEO, Off-Page SEO and Local SEO.
                                        </li>
                                        <li>
                                            Social Media Marketing includes Profile Management, Content Creation, Ad Campaigns and Analytics.
                                        </li>
                                        <li>
                                            Content Marketing includes Blog Writing, Video Content and Infographics.
                                        </li>
                                        <li>
                                            Pay-Per-Click (PPC) Advertising includes Campaign Strategy, Ad Creation, Bid Management and Performance Tracking.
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

export default DigitalMarketing;
