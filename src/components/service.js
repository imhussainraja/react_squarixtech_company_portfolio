import React from 'react';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import Service from './section-components/service-v5';
import Cta from './section-components/cta-v10';
import FaqV2 from './section-components/faq-v2';
import Testimonial from './section-components/testimonial-v2';
import Brand from './section-components/brand-v4';
import Case from './section-components/case';
import Footer from './global-components/footer-v2';
import { Helmet } from 'react-helmet';

const ServiceV1 = () => {
    return <div>
        <Helmet>
        <title>Our Services | Digital Marketing & SEO Agency in London</title>
        <meta name="description" content="Explore the wide range of services offered by Squarix, the top digital marketing and SEO agency in London. From web design to online advertising, we have you covered." />
        <link rel="canonical" href="https://www.squarixtech.com/service" />
        </Helmet>
        <Navbar />
        <PageHeader headertitle="Our Services"  Img="back6.jpg"/>
        <Service />
        <Cta />
        {/* <FaqV2 /> */}
        <Testimonial />
        <Brand />
        <Case  customclass="case-one case-one__team-page case-one__service-page"/>
        <Footer />
    </div>
}

export default ServiceV1

