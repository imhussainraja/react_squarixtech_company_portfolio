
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
                    <section className="blog-list blog-details">
                        <div className="container">
                            <div className="row">
                                {/* orginal its col 8 now i m using 12 to hide side bar */}
                                <div className="col-lg-12">
                                    <div className="blog-one__single">
                                        <div className="blog-one__image">
                                            <img src={publicUrl + `assets/images/blog/${blog?.image}`} alt={imagealt} />
                                        </div>{/* /.blog-one__image */}
                                        <div className="blog-one__content">
                                            <div className="blog-one__top">
                                                <div className="blog-one__author">
                                                    <img src={publicUrl + `assets/images/author/${blog?.authImage}`} className="author-Image" alt={imagealt} />
                                                    <p>{blog?.author}</p>
                                                </div>{/* /.blog-one__author */}
                                                <div className="blog-one__social">
                                                    <span>Share Now</span>
                                                    <b><i className="far fa-share-alt" /></b>
                                                    <a href="#"><i className="fab fa-facebook-f" /></a>
                                                    <a href="#"><i className="fab fa-twitter" /></a>
                                                    <a href="#"><i className="fab fa-linkedin-in" /></a>
                                                </div>{/* /.blog-one__social */}
                                            </div>{/* /.blog-one__top */}
                                            <h3>{blog?.title}</h3>
                                            {
                                                blog.artical.map((line, index) => (
                                                    <p key={index} style={{ fontSize: "16px" }}>{line}<br></br><br></br></p>

                                                ))
                                            }

                                            {/* 					
		            <blockquote>
		              <p>Keeping Node.js Fast Tools Techniques And Tips For Making High Performance Node Ser Ways
		                Another System Commity.
		                <i className="fal fa-quote-right" />
		              </p>
		            </blockquote>
		            <br /> */}


                                        </div>{/* /.blog-one__content */}
                                        <p className="blog-details__tags">
                                            <i className="far fa-tags" />
                                            <span>Popular Tag : </span>
                                            <a href="#">Business,</a>
                                            <a href="#">SEO,</a>
                                            <a href="#">Digital Marketing</a>
                                        </p>{/* /.blog-details__tags */}
                                        <br />
                                    </div>{/* /.blog-one__single */}
                                    <div className="blog-post__nav">
                                        <div className="blog-post__nav-left">
                                            <h3><a href="#">Building Pub Sub Service House Using Node And Redis</a></h3>
                                        </div>{/* /.blog-post__nav-left */}
                                        <div className="blog-post__nav-right">
                                            <h3><a href="#">Once Upon Time Using Story Stre For Better Engagement</a></h3>
                                        </div>{/* /.blog-post__nav-right */}
                                    </div>{/* /.blog-post__nav */}

                                    {/* <Comments /> */}

                                </div>{/* /.col-lg-8 */}

                                {/* <Sidebar /> */}

                            </div>{/* /.row */}
                        </div>{/* /.container */}
                    </section>
                </>
            ) : null}
            <Footer />
        </div>
    );
}

export default BlogList;
