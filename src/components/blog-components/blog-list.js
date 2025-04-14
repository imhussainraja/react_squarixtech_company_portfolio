import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class BlogList extends Component {
  render() {
    let publicUrl = process.env.PUBLIC_URL + '/';
    let imagealt = 'image';

    return (
      <section className="blog-list go-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">

              {/* Blog 1 */}
              <div className="blog-one__single">
                <div className="blog-one__image">
                  <img src={publicUrl + "assets/images/blog/blog1.jpg"} alt={imagealt} />
                </div>
                <div className="blog-one__content">
                  <div className="blog-one__top">
                    <div className="blog-one__author">
                      <img src={publicUrl + "assets/images/author/default.png"} className="author-Image" alt={imagealt} />
                      <p>Amber - (Digital Marketing Expert)</p>
                    </div>
                    <div className="blog-one__social">
                      <span>Share Now</span>
                      <b><i className="far fa-share-alt" /></b>
                      <a href="#"><i className="fab fa-facebook-f" /></a>
                      <a href="#"><i className="fab fa-twitter" /></a>
                      <a href="#"><i className="fab fa-linkedin-in" /></a>
                    </div>
                  </div>
                  <h3><Link to="/blog-details/Digital-Marketing">The Power of Digital Marketing: A Comprehensive Introduction</Link></h3>
                  <p>Digital marketing encompasses a broad range of online tactics...</p>
                  <Link to="/blog-details/Digital-Marketing" className="thm-btn blog-one__btn">Read More <i className="fa fa-angle-double-right" /></Link>
                </div>
              </div>

              {/* Blog 2 */}
              <div className="blog-one__single">
                <div className="blog-one__image">
                  <img src={publicUrl + "assets/images/blog/blog2.jpg"} alt={imagealt} />
                </div>
                <div className="blog-one__content">
                  <div className="blog-one__top">
                    <div className="blog-one__author">
                      <img src={publicUrl + "assets/images/author/default.png"} className="author-Image" alt={imagealt} />
                      <p>Amber - (Digital Marketing Expert)</p>
                    </div>
                    <div className="blog-one__social">
                      <span>Share Now</span>
                      <b><i className="far fa-share-alt" /></b>
                      <a href="#"><i className="fab fa-facebook-f" /></a>
                      <a href="#"><i className="fab fa-twitter" /></a>
                      <a href="#"><i className="fab fa-linkedin-in" /></a>
                    </div>
                  </div>
                  <h3><Link to="/blog-details/Responsive-Web-Design">What Is Responsive Web Design? And How to Get Started</Link></h3>
                  <p>Responsive web design (RWD) refers to designing websites...</p>
                  <Link to="/blog-details/Responsive-Web-Design" className="thm-btn blog-one__btn">Read More <i className="fa fa-angle-double-right" /></Link>
                </div>
              </div>

              {/* Blog 3 */}
              <div className="blog-one__single">
                <div className="blog-one__image">
                  <img src={publicUrl + "assets/images/blog/blog3.jpg"} alt={imagealt} />
                </div>
                <div className="blog-one__content">
                  <div className="blog-one__top">
                    <div className="blog-one__author">
                      <img src={publicUrl + "assets/images/author/default.png"} className="author-Image" alt={imagealt} />
                      <p>Shah hussain - (Software Engineer)</p>
                    </div>
                    <div className="blog-one__social">
                      <span>Share Now</span>
                      <b><i className="far fa-share-alt" /></b>
                      <a href="#"><i className="fab fa-facebook-f" /></a>
                      <a href="#"><i className="fab fa-twitter" /></a>
                      <a href="#"><i className="fab fa-linkedin-in" /></a>
                    </div>
                  </div>
                  <h3><Link to="/blog-details/Search-Engine-Optimization-Guide">What Is SEO? A Search Engine Optimization Guide</Link></h3>
                  <p>SEO, or search engine optimization, is the lowest-cost...</p>
                  <Link to="/blog-details/Search-Engine-Optimization-Guide" className="thm-btn blog-one__btn">Read More <i className="fa fa-angle-double-right" /></Link>
                </div>
              </div>

              {/* Blog 4 */}
              <div className="blog-one__single">
                <div className="blog-one__image">
                  <img src={publicUrl + "assets/images/blog/blog4.jpg"} alt={imagealt} />
                </div>
                <div className="blog-one__content">
                  <div className="blog-one__top">
                    <div className="blog-one__author">
                      <img src={publicUrl + "assets/images/author/default.png"} className="author-Image" alt={imagealt} />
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
                  <h3><Link to="/blog-details/AI-Wont-Replace-Humans">AI Won’t Replace Humans — But Humans With AI Will Replace Humans Without AI</Link></h3>
                  <p>Just as the internet has drastically lowered the cost of information transmission...</p>
                  <Link to="/blog-details/AI-Wont-Replace-Humans" className="thm-btn blog-one__btn">Read More <i className="fa fa-angle-double-right" /></Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default BlogList;
