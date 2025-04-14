import React from 'react';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import PricingV4 from './section-components/pricing-v4';
import Cta from './section-components/cta-v12';
import Footer from './global-components/footer-v2';
import CtaV3 from './section-components/cta-v3';
import { Helmet } from 'react-helmet';


const PricingPage = () => {
    return <div>
         <Helmet>
                        <title>Service Pricing | Affordable Digital Marketing & SEO Packages in London</title>
                        <meta
                            name="description"
                            content="Explore transparent and affordable pricing for digital marketing and SEO services. Get exclusive discounts on tailored packages at Squarix, your top agency in London."
                        />
                        <link
                            rel="canonical"
                            href="https://www.squarixtech.com/pricing"
                        />
                        <meta
                            property="og:url"
                            content="https://www.squarixtech.com/pricing"
                        />
        </Helmet>
        <Navbar />
        <PageHeader headertitle="Monthly Plan" Img="pricing.png" />
        <PricingV4 />
        {/* <PricingV5 /> */}
        <CtaV3></CtaV3>
        <Cta />
        <Footer />
    </div>
}

export default PricingPage

