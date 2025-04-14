import React, { Component, Suspense } from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import stories from "./components/portflio-data/data.json";
import Loader from './components/Loader';
const HomeV1 = React.lazy(() => import('./components/home-v1'));
const About = React.lazy(() => import('./components/about'));
const Service = React.lazy(() => import('./components/service'));
const PortfolioFull = React.lazy(() => import('./components/portfolio-full'));
const PortfolioDetails = React.lazy(() => import('./components/portfolio-details'));
const Pricing = React.lazy(() => import('./components/pricing'));
const BlogList = React.lazy(() => import('./components/blog-list'));
const Contact = React.lazy(() => import('./components/contact'));

const WebsitDevelopment = React.lazy(() => import('./components/services-pages/Website-Development'));
const BrandingDesign = React.lazy(() => import('./components/services-pages/Branding-Design'));
const ShopifyEcommerce = React.lazy(() => import('./components/services-pages/Shopify-Ecommerce'));
const DigitalMarketing = React.lazy(() => import('./components/services-pages/Digital-Marketing'));


const DigitalMarketingblog = React.lazy(() => import('./components/blogs-pages/Digital-Marketing'));
const AIWontReplaceHumans = React.lazy(() => import('./components/blogs-pages/AI-Wont-Replace-Humans'));
const ResponsiveWebDesign = React.lazy(() => import('./components/blogs-pages/Responsive-WebDesign'));
const SearchEngineOptimizationGuide = React.lazy(() => import('./components/blogs-pages/Search-Engine-Optimization-Guide'));



class Root extends Component {
	render() {
		return (
			<Router>
				<Suspense fallback={<Loader></Loader>}>
					<Switch>
						<Route exact path="/" component={HomeV1} />
						{/* <Route exact path="/home-v2" component={HomeV2} />
							<Route exact path="/home-v3" component={HomeV3} />
							<Route exact path="/home-v4" component={HomeV4} /> */}
						<Route path="/about" component={About} />
						{/* <Route path="/service-v2" component={ServiceV2} /> */}

						{/* Services */}
						<Route path="/service" component={Service} />
						<Route path={`/service-details/Website-Development`} component={WebsitDevelopment} />
						<Route path={`/service-details/Digital-Marketing`} component={DigitalMarketing} />
						<Route path={`/service-details/Branding-and-Logo-Design`} component={BrandingDesign} />
						<Route path={`/service-details/Shopify-Store-Creation-Services`} component={ShopifyEcommerce} />


		
						{/* <Route path="/portfolio-standard" component={PortfolioStandard} /> */}
						<Route path="/portfolio" component={PortfolioFull} />
						{/* <Route path="/portfolio-masonary" component={PortfolioMasonary} /> */}
						{
							stories.map((story, index) => (
								<Route key={index} path={`/portfolio-details/${story.story_id}`} component={PortfolioDetails} />
							))
						}
						<Route path="/pricing" component={Pricing} />
						{/* <Route path="/faq" component={Faq} />
							<Route path="/testimonial" component={Testimonial} />
							<Route path="/team" component={Team} /> */}
						{/* <Route path="/blogs" component={BlogGrid} /> */}


						{/* Blogs */}
						<Route path="/blog-list" component={BlogList} />
						<Route path={`/blog-details/Digital-Marketing`} component={DigitalMarketingblog} />
						<Route path={`/blog-details/Responsive-Web-Design`} component={ResponsiveWebDesign} />
						<Route path={`/blog-details/Search-Engine-Optimization-Guide`} component={SearchEngineOptimizationGuide} />
						<Route path={`/blog-details/AI-Wont-Replace-Humans`} component={AIWontReplaceHumans} />
						
						<Route path="/contact" component={Contact} />
					</Switch>
				</Suspense>
			</Router>
		);
	}
}

export default Root;

ReactDOM.render(<Root />, document.getElementById('react-root'));