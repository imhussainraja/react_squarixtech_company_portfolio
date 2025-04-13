import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from './sidebar';
import blogs from "../blog-data/blogs.json"
class BlogList extends Component {
  render() {
    let publicUrl = process.env.PUBLIC_URL+'/'
    let imagealt = 'image'
    return (
      <section className="blog-list  go-top">
		  <div className="container">
		    <div className="row">
		      <div className="col-lg-12">
				{
					blogs.map((blog,index)=>(
						<div className="blog-one__single" key={index}>
							<div className="blog-one__image">
							<img src={publicUrl+`assets/images/blog/${blog?.image}`}alt={ imagealt } />
							</div>{/* /.blog-one__image */}
							<div className="blog-one__content">
							<div className="blog-one__top">
								<div className="blog-one__author">
								<img src={ publicUrl+`assets/images/author/${blog?.authImage}`} className="author-Image" alt={ imagealt } />
								<p>{blog.author}</p>
								</div>{/* /.blog-one__author */}
								<div className="blog-one__social">
								<span>Share Now</span>
								<b><i className="far fa-share-alt" /></b>
								<a href="#" ><i className="fab fa-facebook-f" /></a>
								<a href="#"><i className="fab fa-twitter" /></a>
								<a href="#"><i className="fab fa-linkedin-in" /></a>
								</div>{/* /.blog-one__social */}
							</div>{/* /.blog-one__top */}
							<h3><Link to={`/blog-details/${blog?.blogId}`}>{blog?.title}</Link></h3>
							<p>{blog?.artical[0]}</p>
							<Link to={`/blog-details/${blog?.blogId}`} className="thm-btn blog-one__btn">Read More <i className="fa fa-angle-double-right" /></Link>
							{/* /.thm-btn */}
							</div>{/* /.blog-one__content */}
					  </div>
					))
				}

		        <div className="blog-one__single blog-one__qoute-post">
		          <i className="fal fa-quote-right" />
		          <h3><Link to="/blog-details">Meet Smashing Book New Frontiers In Web Design For Better Enge Tools Techniques
		              Making</Link></h3>
		        </div>{/* /.blog-one__qoute-post */}   
		        {/* <div className="post-pagination">
		          <a href="#"><i className="fa fa-angle-left" /></a>
		          <a href="#">1</a>
		          <a href="#">2</a>
		          <a href="#"><i className="fa fa-angle-right" /></a>
		        </div> */}
				{/* /.post-pagination */}
		      </div>{/* /.col-lg-8 */}

		      {/* <Sidebar /> */}
		   
		   
		    </div>{/* /.row */}
		  </div>{/* /.container */}
		</section>

    )
  }
}

export default BlogList;
