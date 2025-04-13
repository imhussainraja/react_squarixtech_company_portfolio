import React, { useEffect, useState } from 'react';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import PortfolioDetailsPage from './section-components/portfolio-details';
import RelatedProjct from './section-components/related-project';
import Cta from './section-components/cta-v10';
import Footer from './global-components/footer-v2';

const PortfolioDetails = () => {
    const [story_id, setStory_id] = useState("");

    useEffect(() => {
        // Extract the last part of the URL hash
        const hash = window.location.href;
        const title = hash.split('/').pop(); // Get the last part after splitting by '/'
        setStory_id(title);
    }, []);

    return <div>
        <Navbar />
        {
                story_id !== "" ? <>
                            <PageHeader headertitle={`Blog Details: ${story_id}` } Img ={"back8.png"}/>
                            <PortfolioDetailsPage story_id={story_id}/>
                            </> : <></>
        }
        <RelatedProjct />
        <Cta />
        <Footer />
    </div>
}

export default PortfolioDetails

