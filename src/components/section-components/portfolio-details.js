import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import parse from 'html-react-parser';
import stories from "../portflio-data/data.json"
class PortFolioDetails extends Component {
  
  render() {
    
        let storyId = this.props.story_id;
        let storyData = stories.find((data)=>data.story_id === storyId);
        let publicUrl = process.env.PUBLIC_URL+'/'
        let imagealt = 'image'

    return  <section className="portfolio-details">
        <div className="container">
          <h3 className="portfolio-details__title">{storyData.heading}</h3>
          <br />
          <p><h3>Challenge</h3>  {storyData.top_heading_content}</p>
          <br />
          <img src={publicUrl+`assets/images/stories/${storyData.image}`} alt={ imagealt } className="img-fluid" />
          <br />
          <br />
          <h3>Solution</h3>
          {
            storyData.solution.map((data)=>(
              <>
              <p><h5>{data.heading}</h5>{data.heading_content}</p>
              <br />
              </>
            ))
          }
          <br /> 
          
          <h3>Outcomes</h3>
          {
            storyData.results.map((data)=>(
              <>
              <p><h5>{data.heading}</h5>{data.content}</p>
              <br />
              </>
            ))
          }
          <p>{storyData.conclusion}</p>
          <br />
          <br />
          <br />

          <h4>Project Info</h4>
          <br />
          <div className="portfolio-details__box">
            <div className="portfolio-details__box-single">
              <h3>Project Name</h3>
              <p>{storyData.heading}</p>
            </div>{/* /.portfolio-details__box-single */}
            <div className="portfolio-details__box-single">
              <h3>Project Date</h3>
              <p>{storyData.project_start_date}</p>
            </div>{/* /.portfolio-details__box-single */}
            {/* <div className="portfolio-details__box-single">
              <h3>Our Clients </h3>
              <p>Bc Design Studio</p>
            </div> */}
            {/* /.portfolio-details__box-single */}
            <div className="portfolio-details__box-single">
              <h3>Location</h3>
              <p>{storyData.project_location}</p>
            </div>
            <div className="portfolio-details__box-single">
              <h3>End Date</h3>
              <p>{storyData.project_end_date}</p>
            </div>
          </div>
        </div>
      </section>


        }
}

export default PortFolioDetails