import React from 'react';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import Portfolio from './section-components/portfolio-full';
import Cta from './section-components/cta-v11';
import Footer from './global-components/footer-v2';
import { Helmet } from 'react-helmet';

const PortfolioFull = () => {
    return <div>
        <Helmet>
        <title>Our Work | Squarix - Successful Digital Marketing Campaign</title>
        <meta name="description" content="See the successful projects and case studies from Squarix. As a leading digital marketing agency in London and Romford, we deliver exceptional results for our clients." />
        </Helmet>
        <Navbar />
        <PageHeader headertitle="Success Stories"  Img ={"back8.png"}/>
        <Portfolio />
        <Cta />
        <Footer />
    </div>
}

export default PortfolioFull

