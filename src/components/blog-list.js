import React from 'react';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import BlogGridView from './blog-components/blog-list';
import Footer from './global-components/footer-v2';
import { Helmet } from 'react-helmet';

const BlogList = () => {
    return <div>
        <Helmet>
        <title>Digital Marketing Insights & Tips | Squarix Blog</title>
        <meta name="description" content="Stay updated with the latest digital marketing insights, tips, and strategies on the Squarix blog. Learn about SEO, social media, and online advertising in London and Romford." />
        </Helmet>
        <Navbar />
        <PageHeader headertitle="Standard Blog"  Img ={"back7.jpg"}/>
        <BlogGridView />
        <Footer />
    </div>
}

export default BlogList

