import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import BeatLoader from "react-spinners/BeatLoader";

const Contact = () => {
    const form = useRef();
    const [emailsent ,setEmailSent] = useState(false)
    const [loading ,setLoading] = useState(false)


    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true)
        emailjs
            .sendForm('service_pv3183f', 'template_l3ur126', form.current,'C8LoSaghz1UhFV2FV')
            .then(
                () => {
                    setLoading(false)
                    setEmailSent(true);
                },
                (error) => {
                    setLoading(false)
                    console.log('FAILED...', error.text);
                },
            );
    };
    return (
        <div> 
            <section className="contact-two">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5">
                            <div className="contact-two__content">
                                <div className="contact-two__block">
                                    <h3>Don't Hesitate To Contact Us</h3>
                                </div>
                                <ul className="list-unstyled contact-two__info-list">
                                    <li>
                                        <div className="contact-two__info-list-title">
                                            <i className="far fa-map-marked" />
                                            Address :
                                        </div>
                                        <p>Office No. 7 2nd Floor, 246-250 Romford Road, <br />London, England, E7 9HZ</p>
                                    </li>
                                    <li>
                                        <div className="contact-two__info-list-title">
                                            <i className="far fa-phone" />
                                            Call Us :
                                        </div>
                                        <p><a href="tel:+447940954749">+44 7940954749</a></p>
                                    </li>
                                    <li>
                                        <div className="contact-two__info-list-title">
                                            <i className="far fa-envelope" />
                                            Email Us :
                                        </div>
                                        <p><a href="mailto:Info@squarixtech.com">Info@squarixtech.com</a></p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-7">

                            {
                                !emailsent ? <>
                            <form ref={form} onSubmit={sendEmail} className="contact-two__form">
                                <div className="contact-two__block">
                                    <h3>Get In Touch</h3>
                                    <p>Ready to elevate your digital presence? Contact SQUARIX Technologies today. <br />Let's discuss how we can transform your digital strategies and drive your business forward.</p>
                                </div>
                                <div className="row">
                                    <div className="col-md-6">
                                        <input type="text" name="fullName" required placeholder="Full Name" />
                                    </div>
                                    <div className="col-md-6">
                                        <input type="email" name="emailAddress" required placeholder="Email Address" />
                                    </div>
                                    <div className="col-md-12">
                                        <input type="text" name="subject" required placeholder="Subject" />
                                    </div>
                                    <div className="col-md-12">
                                        <textarea name="message" required placeholder="Message" />
                                    </div>
                                    <div className="col-md-12">
                                        {/* <button type="submit" className="thm-btn contact-two__btn" disabled={true}>Send Message <i className="fa fa-angle-double-right" /></button> */}
                                        <button type="submit" className="thm-btn contact-two__btn" disabled={emailsent ? true : false}>
                                            {
                                                loading ? (
                                                    <BeatLoader loading={true} size={10} color='white' aria-label="Loading Spinner" data-testid="loader"/>
                                                ) : (
                                                    <div>Send Message <i className="fa fa-angle-double-right" /></div>
                                                )
                                            } </button>
                                    </div>
                                </div>
                            </form> 
                                </> : <>
                                <div className='email-success-message'>
                                    <h3>Email sent Successfully</h3>
                                    <p>Thank you for reaching out to Squarix Technologies</p>
                                </div>
                                </> 
                            }
                        </div>
                    </div>
                </div>
            </section>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.2159403092887!2d0.01774469384137195!3d51.54593923523929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a797f021268d%3A0x4bdbb62221a018ca!2s246-250%20Romford%20Rd%2C%20London%20E7%209HZ%2C%20UK!5e0!3m2!1sen!2s!4v1715178548732!5m2!1sen!2s" className="google-map__contact" allowFullScreen />
        </div>
    );
};

export default Contact;
