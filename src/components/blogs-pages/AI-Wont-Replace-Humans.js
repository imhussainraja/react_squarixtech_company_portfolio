import React from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '../global-components/navbar-v2';
import PageHeader from '../global-components/page-header';
import Footer from '../global-components/footer-v2';

const AIWontReplaceHumans = () => {
    return (
        <div>
            <Helmet>
                <title>AI Won’t Replace Humans — But Humans With AI Will Replace Humans Without AI</title>
                <meta
                    name="description"
                    content="Understand the evolving role of AI in the workplace and how it enhances human capabilities while transforming business models and operations."
                />
                <link
                    rel="canonical"
                    href="https://www.squarixtech.com/blog-details/AI-Wont-Replace-Humans"
                />
                <meta
                    property="og:url"
                    content="https://www.squarixtech.com/blog-details/AI-Wont-Replace-Humans"
                />
            </Helmet>

            <Navbar />
            <PageHeader headertitle="Blog Details: AI & The Future of Work" Img={"back7.jpg"} />

            <section className="blog-list blog-details">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="blog-one__single">
                                <div className="blog-one__image">
                                    <img src="/assets/images/blog/blog4.jpg" alt="AI Blog" />
                                </div>
                                <div className="blog-one__content">
                                    <div className="blog-one__top">
                                        <div className="blog-one__author">
                                            <img src="/assets/images/author/default.png" className="author-Image" alt="Author" />
                                            <p>Karim Lakhani (Harvard Business School)</p>
                                        </div>
                                        <div className="blog-one__social">
                                            <span>Share Now</span>
                                            <b><i className="far fa-share-alt" /></b>
                                            <a href="#"><i className="fab fa-facebook-f" /></a>
                                            <a href="#"><i className="fab fa-twitter" /></a>
                                            <a href="#"><i className="fab fa-linkedin-in" /></a>
                                        </div>
                                    </div>

                                    <h3>AI Won’t Replace Humans — But Humans With AI Will Replace Humans Without AI</h3>

                                    <p style={{ fontSize: "16px" }}>
                                        Just as the internet has drastically lowered the cost of information transmission, AI will lower the cost of cognition. That’s according to Harvard Business School professor Karim Lakhani, who has been studying AI and machine learning in the workplace for years. As the public comes to expect companies that deliver seamless, AI-enhanced experiences and transactions, leaders need to embrace the technology, learn to harness its potential, and develop use cases for their businesses. “The places where you can apply it?” he says. “Well, where do you apply thinking?”
                                        <br /><br />
                                        “The New World of Work” explores how top-tier executives see the future and how their companies are trying to set themselves up for success. Each week, Ignatius talks to a top leader on LinkedIn Live — previous interviews included Microsoft CEO Satya Nadella and former PepsiCo CEO Indra Nooyi. He also shares an inside look at these conversations —and solicits questions for future discussions — in a newsletter just for HBR subscribers. If you’re a subscriber, you can sign up here.
                                        <br /><br />
                                        What we observed was that the entire business architecture in many of these AI-first companies at that time, in terms of business model, how you create value, how you capture value, and your operating model, how you deliver value, how you achieve scope, the number of customers you serve, the number of products you have, scale, the number of customers you serve, and learning these fundamental parts of a business architecture, were being rewired because of machine learning, AI, and digital technologies.
                                        <br /><br />
                                        If you just reflect for a bit on your experience using Google, for example, much of your Google experience is fully automated, from the ads you see to the search you do to, if you’re using Gmail, how you interact with them. It’s not people that do those activities, it’s the algorithms that make that happen. Similarly with all the large e-commerce platforms like an Amazon or Alibaba or Netflix. But these companies work in a fundamentally different way than a company like General Electric, where I grew up right out of college in my first job.
                                        <br /><br />
                                        These companies, the machines and the algorithms are at the center. The work is automated. The humans are actually designing the algorithms and testing them and checking them, making sure they’re working within bounds, but the actual transactions and activities are being mediated through the machines.
                                    </p>
                                </div>

                                <p className="blog-details__tags">
                                    <i className="far fa-tags" />
                                    <span>Popular Tag : </span>
                                    <a href="#">AI,</a>
                                    <a href="#">Automation,</a>
                                    <a href="#">Future of Work</a>
                                </p>
                                <br />
                            </div>

                            <div className="blog-post__nav">
                                <div className="blog-post__nav-left">
                                    <h3><a href="#">What Is SEO? A Search Engine Optimization Guide</a></h3>
                                </div>
                                <div className="blog-post__nav-right">
                                    <h3><a href="#">Boost Your Brand With Effective Visual Identity</a></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default AIWontReplaceHumans;
