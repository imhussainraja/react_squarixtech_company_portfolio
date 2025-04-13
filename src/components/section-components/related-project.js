import React, { Component } from "react";
import { Link } from "react-router-dom";
import parse from "html-react-parser";
import stories from "../portflio-data/data.json";

class RelatedProject extends Component {
  render() {
    let publicUrl = process.env.PUBLIC_URL + "/";
    let imagealt = "image";

    return (
      <section className="portfolio-three portfolio-three__standard-page portfolio-three__recent-work  go-top">
        <div className="block-title-two text-center">
          <p>our project</p>
          <h3>Related Project</h3>
        </div>
        <div className="container-fluid">
          <div className="row gallery-content filter-layout">
            {stories.map((data) => (
              <div className="col-lg-3 col-md-6 col-sm-12 design masonary-item">
                <div className="portfolio-three__single">
                  <div className="portfolio-three__image">
                    <img
                      src={ publicUrl + `assets/images/stories/${data.image}`}
                      alt={imagealt}
                    />
                  </div>
                  <div className="portfolio-three__content">
                    <div className="portfolio-three__content-inner">
                      <Link
                        to={`${data.story_id}`}
                        className="portfolio-three__link"
                      >
                        <i className="fa fa-long-arrow-alt-right" />
                      </Link>
                      <h3>
                        <Link to={`${data.story_id}`}>Creative Work</Link>
                      </h3>
                      <p>
                        <Link to={`${data.story_id}`}>Design.</Link>
                        <Link to={`${data.story_id}`}>Branding</Link>
                      </p>
                    </div>
                    {/* /.portfolio-three__content-inner */}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* /.row no-gutters */}
        </div>
      </section>
    );
  }
}

export default RelatedProject;
