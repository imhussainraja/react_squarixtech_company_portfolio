import React from 'react';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import Contact from './section-components/contact-page';
import Footer from './global-components/footer-v2';
import { Helmet } from 'react-helmet';


const ContactPage = () => {
    return <div>
        <Helmet>
        <title>Contact Squarix | Digital Marketing Agency in London</title>
        <meta name="description" content="Get in touch with Squarix, a top digital marketing agency in London and Romford. Contact us for SEO, social media marketing, web design, and more." />
        </Helmet>
        <Navbar />
        <PageHeader headertitle="Contact Us"  Img="back4.jpg"/>
        <Contact />
        <Footer />
    </div>
}

export default ContactPage

