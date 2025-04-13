import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';
import blogs from "../blog-data/blogs.json";

class PostSlider extends Component {
    render() {
        const publicUrl = process.env.PUBLIC_URL + '/';
        const imagealt = 'image';

        return (
            <section className="blog-one">
                <div className="container-fluid">
                    <div className="blog-one__left">
                        <div className="block-title text-left">
                            <p><span>Our Blog</span></p>
                            <h3>Reads Our Latest <br /> News &amp; Blog</h3>
                            <div className="block-title__line" />
                        </div>
                        <p>Discover SquarixTech's latest news and insights in our blog. Stay up-to-date on tech trends, innovation, and company updates. Dive in for expert perspectives and industry-leading content.</p>
                        <div className="blog-one__carousel-btn__wrap">
                            <a href="#" className="blog-one__carousel-btn-left"><i className="fa fa-angle-double-left" /></a>
                            <a href="#" className="blog-one__carousel-btn-right"><i className="fa fa-angle-double-right" /></a>
                        </div>
                    </div>
                    <div className="blog-one__right go-top">
                        <div className="blog-one__carousel owl-carousel owl-theme thm__owl-carousel" data-carousel-prev-btn=".blog-one__carousel-btn-left" data-carousel-next-btn=".blog-one__carousel-btn-right" data-options="{&quot;loop&quot;: true, &quot;margin&quot;: 30, &quot;stagePadding&quot;: 0, &quot;items&quot;: 3, &quot;smartSpeed&quot;: 700, &quot;autoplay&quot;: true, &quot;autoplayTimeout&quot;: 7000, &quot;nav&quot;: false, &quot;dots&quot;: false, &quot;responsive&quot;: { &quot;0&quot;: { &quot;items&quot;: 1 }, &quot;991&quot;: { &quot;items&quot;: 2 }, &quot;1200&quot;: { &quot;items&quot;: 3 } }}">
                            {blogs.map((blog, index) => (
                                <div className="item" key={index}>
                                    <div className="blog-one__single">
                                        <div className="blog-one__image">
                                            <img src={publicUrl + `assets/images/blog/${blog.image}`} alt={imagealt} />
                                        </div>
                                        <div className="blog-one__content">
                                            <div className="blog-one__author">
                                                <img src={publicUrl + `assets/images/author/${blog.authImage}`}  className = "author-Image"alt={imagealt} />
                                                <p>{blog.author}</p>
                                            </div>
                                            <h3><Link to={`/blog-details/${blog.blogId}`}>{blog.title}</Link></h3>
                                            <Link to={`/blog-details/${blog.blogId}`} className="thm-btn blog-one__btn">Read More <i className="fa fa-angle-double-right" /></Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }
}

export default PostSlider;
