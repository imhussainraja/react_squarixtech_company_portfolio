import React from "react";
import Helmet from "react-helmet";
import Navbar from '../global-components/navbar-v2';
import PageHeader from '../global-components/page-header';
import Video from '../section-components/video-v3';
import Brand from "../section-components/brand-v4";
import Testimonial from '../section-components/testimonial-v2';
import Footer from '../global-components/footer-v2';

const BrandingAndLogoDesign = () => {
    return (
        <div>
            <Helmet>
                <title>Branding &amp; Logo Design Services | Squarix - London</title>
                <meta
                    name="description"
                    content="Elevate your brand with professional branding and logo design services from Squarix. Based in London, we create impactful and memorable brand identities."
                />
                <link
                    rel="canonical"
                    href="https://www.squarixtech.com/service-details/Branding-and-Logo-Design"
                />
            </Helmet>
            <Navbar />
            <PageHeader headertitle="Branding-and-Logo-Design" Img="back9.png" />
            <>
                <section className="service-details">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 clearfix">
                                <img
                                    src={process.env.PUBLIC_URL + "/assets/images/services/top-section.png"}
                                    alt="Branding and Logo Design Service"
                                    className="float-right wow fadeInLeft"
                                    data-wow-duration="1500ms"
                                />
                            </div>
                            <div className="col-lg-6">
                                <div className="service-details__content">
                                    <h3>Why Branding and Logo Design Matter</h3>
                                    <p>
                                        In today's competitive market, a strong brand identity is crucial for business success. Your brand is more than just a logo; it encompasses your company's values, mission, and the overall impression you leave on your customers.
                                    </p>
                                    <p>
                                        Effective branding and logo design: Establishes a strong, memorable presence, Builds customer trust and loyalty, Differentiates you from competitors and Communicates your business values and vision.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <img
                                    src={process.env.PUBLIC_URL + "/assets/images/services/bottom-section.png"}
                                    alt="Branding and Logo Design Service"
                                    className="wow fadeInRight"
                                    data-wow-duration="1500ms"
                                />
                            </div>
                            <div className="col-lg-6">
                                <div className="service-details__content">
                                    <h3>Our Comprehensive Branding Services</h3>
                                    <ul className="list-unstyled service-details__list">
                                        <li>
                                            Brand Strategy - Our team conducts in-depth market research and competitor analysis to craft a unique brand positioning.
                                        </li>
                                        <li>
                                            Logo Design - Our creative designers specialize in crafting unique and memorable logos that encapsulate your brand's essence.
                                        </li>
                                        <li>
                                            Brand Identity Development - brand identity that includes your logo, color palette, typography, and visual elements.
                                        </li>
                                        <li>
                                            Brand Guidelines - We provide detailed brand guidelines that outline how to use your brand elements correctly.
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

export default BrandingAndLogoDesign;
