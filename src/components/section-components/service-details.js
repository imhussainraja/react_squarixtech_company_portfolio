import React, { Component } from "react";
import { Link } from "react-router-dom";
import parse from "html-react-parser";
import serviceData from "../service-detail/servicedata.json";
import { Helmet } from "react-helmet";
class ServiceDetails extends Component {
  render() {
    let service_id = this.props.service_id;
    let service = serviceData.find((data) => data["service-id"] === service_id);
    let publicUrl = process.env.PUBLIC_URL + "/";
    let imagealt = "image";

    return (
      <>
        <section className="service-details">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 clearfix">
                <img
                  src={publicUrl + "assets/images/services/top-section.png"}
                  alt={imagealt}
                  className="float-right wow fadeInLeft"
                  data-wow-duration="1500ms"
                />
              </div>
              {/* /.col-lg-6 */}
              <div className="col-lg-6">
                <div className="service-details__content">
                  <h3>{service.heading1}</h3>
                  <p>{service.content1}</p>
                  <p>{service.content1_sub}</p>
                </div>
                {/* /.service-details__content */}
              </div>
              {/* /.col-lg-6 */}
            </div>
            {/* /.row */}
            <div className="row">
              <div className="col-lg-6">
                <img
                  src={publicUrl + "assets/images/services/bottom-section.png"}
                  alt={imagealt}
                  className="wow fadeInRight"
                  data-wow-duration="1500ms"
                />
              </div>
              {/* /.col-lg-6 */}
              <div className="col-lg-6">
                <div className="service-details__content">
                  <h3>{service.heading2}</h3>
                  <ul className="list-unstyled service-details__list">
                    {service.content2.map((data) => (
                      <li>{data}</li>
                    ))}
                  </ul>
                  {/* /.list-unstyled service-details__list */}
                </div>
                {/* /.service-details__content */}
              </div>
              {/* /.col-lg-6 */}
            </div>
            {/* /.row */}
          </div>
          {/* /.container */}
        </section>
      </>
    );
  }
}

export default ServiceDetails;
