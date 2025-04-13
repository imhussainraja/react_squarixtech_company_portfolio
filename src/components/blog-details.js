// import React, { useEffect, useState } from 'react';
// import Navbar from './global-components/navbar-v2';
// import PageHeader from './global-components/page-header';
// import BlogDetails from './blog-components/blog-details';
// import Footer from './global-components/footer-v2';

// const BlogList = () => {
//     const [blogTitle, setBlogTitle] = useState("");

//     useEffect(() => {
//         // Extract the last part of the URL hash
//         const hash = window.location.href;
//         const title = hash.split('/').pop(); // Get the last part after splitting by '/'
//         setBlogTitle(title);
//     }, []);

//     return (
//         <div>
//             <Navbar />
//             {
//                 blogTitle !== "" ? <>
//                             <PageHeader headertitle={`Blog Details: ${blogTitle}` } Img ={"back7.jpg"}/>
//                             <BlogDetails title={blogTitle} />
//                             </> : <></>
//             } 
//             <Footer />
//         </div>
//     );
// }

// export default BlogList;




import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet'; // Import Helmet for dynamic metadata
import Navbar from './global-components/navbar-v2';
import PageHeader from './global-components/page-header';
import BlogDetails from './blog-components/blog-details';
import Footer from './global-components/footer-v2';
import blogs from "../components/blog-data/blogs.json"

const BlogList = () => {
    const [blogTitle, setBlogTitle] = useState("");
    const [blogDataItem, setBlogDataItem] = useState(null);

    useEffect(() => {
        // Extract the last part of the URL for blog title
        const hash = window.location.href;
        const title = hash.split('/').pop(); // Get the last part after splitting by '/'
        setBlogTitle(title);
    }, []);

    useEffect(() => {
        if (blogTitle) {
            const blogItem = blogs.find((blog) => blog.blogId === blogTitle); 
            setBlogDataItem(blogItem);
        }
    }, [blogTitle]);

    return (
        <div>
            <Helmet>
                {/* Dynamic meta title */}
                <title>{blogDataItem ? blogDataItem.title : "Blog Details"}</title>

                {/* Dynamic meta description */}
                <meta 
                    name="description" 
                    content={blogDataItem ? blogDataItem.metaDescription : "Blog description goes here"} 
                />

                {/* Dynamic canonical link */}
                <link 
                    rel="canonical" 
                    href={`https://www.squarixtech.com/blog-details/${blogTitle}`} 
                />

                <meta 
                    property="og:url" 
                    content={`https://www.squarixtech.com/blog-details/${blogTitle}`} 
                />
            </Helmet>

            <Navbar />
            {blogTitle !== "" && blogDataItem ? (
                <>
                    <PageHeader headertitle={`Blog Details: ${blogTitle}`} Img={"back7.jpg"} />
                    <BlogDetails title={blogTitle} />
                </>
            ) : null}
            <Footer />
        </div>
    );
}

export default BlogList;
