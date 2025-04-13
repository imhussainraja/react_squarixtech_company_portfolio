import React from 'react';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import About from './section-components/about';
import FunfactV4 from './section-components/funfact-v4';
import Cta from './section-components/cta-v9';
import Team from './section-components/team-v2';
import Testimonial from './section-components/testimonial-style-one';
import Brand from './section-components/brand-v4';
import AboutV6 from './section-components/about-v6';
import Footer from './global-components/footer-v2';
import { Helmet } from 'react-helmet';

const AboutPage = () => {
    return <div>
        <Helmet>
        <title>About Squarix | Leading Digital Marketing Agency in London</title>
        <meta name="description" content="Learn about Squarix, a premier digital marketing agency in London and Romford. Discover our mission, values, and the expert team dedicated to your business success." />
      </Helmet>
        <Navbar />
        <PageHeader headertitle="About Us" Img="back1.jpg" />
        <About />
        <FunfactV4 />
        <Cta />
        {/* <Team /> */}
        <Testimonial />
        <Brand />
        <AboutV6 />
        <Footer />
    </div>
}

export default AboutPage

