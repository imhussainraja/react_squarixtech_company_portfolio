// import React, { useEffect, useState } from 'react';
// import Navbar from './global-components/navbar-v2';
// import PageHeader from './global-components/page-header';
// import Service from './section-components/service-details';
// import Video from './section-components/video-v3';
// import FunFact from './section-components/funfact-v5';
// import Pricing from './section-components/pricing-v4';
// import Testimonial from './section-components/testimonial-v2';
// import Brand from './section-components/brand-v4';
// import Case from './section-components/case';
// import Footer from './global-components/footer-v2';
// import serviceData from "./service-detail/servicedata.json";

// const ServiceV1 = () => {
//     const [service_id, setService_id] = useState("");
//     const [data, setData] = useState(null);

//     useEffect(() => {
//         const hash = window.location.href;
//         const title = hash.split('/').pop(); 
//         setService_id(title);
//     }, []);

//     useEffect(() => {
//         if (service_id) {
//             const serviceDataItem = serviceData.find((data) => data["service-id"] === service_id);
//             setData(serviceDataItem);
//         }
//     }, [service_id]);

//     useEffect(() => {
//         if (data) {
//             document.title = data.meta_title;
//             const metaDescription = document.querySelector('meta[name="description"]');
//             if (metaDescription) {
//                 metaDescription.setAttribute("content", data.meta_data);
//             } else {
//                 const meta = document.createElement('meta');
//                 meta.name = "description";
//                 meta.content = data.meta_data;
//                 document.head.appendChild(meta);
//             }
//         }
//     }, [data]);

//     return (
//         <div>
//             <Navbar />
//             {service_id && data ? (
//                 <>
//                     <PageHeader headertitle={`${service_id}`} Img={"back9.png"} />
//                     <Service service_id={service_id} />
//                 </>
//             ) : null}
//             <Video />
//             {/* <FunFact /> */}
//             {/* <Pricing /> */}
//             <Brand />
//             <Testimonial />
//             <Footer />
//         </div>
//     );
// };

// export default ServiceV1;

import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import Service from './section-components/service-details';
import Video from './section-components/video-v3';
import Testimonial from './section-components/testimonial-v2';
import Brand from './section-components/brand-v4';
import Footer from './global-components/footer-v2';
import serviceData from "./service-detail/servicedata.json";

const ServiceV1 = () => {
    const [service_id, setService_id] = useState("");
    const [data, setData] = useState(null);

    useEffect(() => {
        const hash = window.location.href;
        const title = hash.split('/').pop(); 
        setService_id(title);
    }, []);

    useEffect(() => {
        if (service_id) {
            const serviceDataItem = serviceData.find((data) => data["service-id"] === service_id);
            setData(serviceDataItem);
        }
    }, [service_id]);

    return (
        <div>
            <Helmet>
                {/* Set dynamic meta title */}
                <title>{data ? data.meta_title : "Service Details"}</title>

                {/* Set dynamic meta description */}
                <meta
                    name="description"
                    content={data ? data.meta_data : "Default service description"}
                />

                {/* Set dynamic canonical link */}
                <link
                    rel="canonical"
                    href={`https://www.squarixtech.com/service-details/${service_id}`}
                />

                {/* Optional: Add other SEO meta tags like OpenGraph */}
                {/* <meta
                    property="og:title"
                    content={data ? data.meta_title : "Service Details"}
                />
                <meta
                    property="og:url"
                    content={`https://www.squarixtech.com/service-details/${service_id}`}
                /> */}
            </Helmet>

            <Navbar />
            {service_id && data ? (
                <>
                    <PageHeader headertitle={`${service_id}`} Img={"back9.png"} />
                    <Service service_id={service_id} />
                </>
            ) : null}
            <Video />
            <Brand />
            <Testimonial />
            <Footer />
        </div>
    );
};

export default ServiceV1;
