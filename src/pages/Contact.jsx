
import { useState } from "react";
import {
    FiArrowUpRight,
    FiMail,
    FiMapPin,
    FiGithub,
    FiLinkedin,
    FiInstagram,
    FiSend
} from "react-icons/fi";

import "../styles/pages/contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const WHATSAPP_NUMBER = "8015636402";

    const socialLinks = [
        {
            name: "GitHub",
            username: "View my repositories",
            url: "https://github.com/Hariharan0730",
            icon: FiGithub
        },
        {
            name: "LinkedIn",
            username: "Connect professionally",
            url: "https://linkedin.com/in/hariharan0730",
            icon: FiLinkedin
        },
        {
            name: "Instagram",
            username: "Follow my journey",
            url: "https://www.instagram.com/the_edtr_",
            icon: FiInstagram
        }
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const whatsappMessage = `Hi Hariharan,

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}`;

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            whatsappMessage
        )}`;

        window.open(whatsappURL, "_blank");
    };

    return (
        <main className="contact-page">
            <div className="contact-container">

                <div
                    className="contact-topline"
                    data-reveal="repeat"
                >
                    <span className="contact-status">
                        <span className="contact-status-dot"></span>
                        GET IN TOUCH
                    </span>
                </div>

                <section className="contact-hero">
                    <div>
                        <span
                            className="contact-kicker"
                            data-reveal="repeat"
                        >
                            HAVE A PROJECT IN MIND?
                        </span>

                        <h1 data-reveal="repeat">
                            LET'S WORK
                            <span> TOGETHER.</span>
                        </h1>

                        <p data-reveal="repeat">
                            Have an idea, a project or just want to say hello?
                            I'm always open to discussing new opportunities
                            and creative collaborations.
                        </p>
                    </div>

                    <div
                        className="contact-hero-side"
                        data-reveal="repeat"
                    >
                        <span>OPEN TO</span>
                        <strong>NEW</strong>
                        <span>OPPORTUNITIES</span>
                    </div>
                </section>

                <section className="contact-content">

                    <div className="contact-info">

                        <div
                            className="contact-section-heading"
                            data-reveal="repeat"
                        >
                            <span className="contact-kicker">
                                CONTACT DETAILS
                            </span>

                            <h2>
                                LET'S START A
                                <span> CONVERSATION.</span>
                            </h2>
                        </div>

                        <a
                            href="mailto:haranhari0730@gmail.com"
                            className="contact-info-item"
                            data-reveal="repeat"
                        >
                            <div className="contact-info-icon">
                                <FiMail />
                            </div>

                            <div>
                                <span>EMAIL ME</span>
                                <strong>
                                    haranhari0730@gmail.com
                                </strong>
                            </div>

                            <FiArrowUpRight className="contact-info-arrow" />
                        </a>

                        <div
                            className="contact-info-item"
                            data-reveal="repeat"
                        >
                            <div className="contact-info-icon">
                                <FiMapPin />
                            </div>

                            <div>
                                <span>LOCATION</span>

                                <strong>
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=Thirukkalukundram%2C+Chengalpattu%2C+Tamil+Nadu%2C+India"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-location-link"
                                    >
                                        Thirukkalukundram, Chengalpet,
                                        Tamil Nadu, India
                                    </a>
                                </strong>
                            </div>
                        </div>

                        <div
                            className="contact-availability"
                            data-reveal="repeat"
                        >
                            <span className="contact-status-dot"></span>

                            <div>
                                <strong>
                                    Available for opportunities
                                </strong>

                                <p>
                                    Open to freelance projects and
                                    collaborations.
                                </p>
                            </div>
                        </div>

                        <div className="contact-socials">
                            <span
                                className="contact-kicker"
                                data-reveal="repeat"
                            >
                                FIND ME ONLINE
                            </span>

                            {socialLinks.map((social, index) => {
                                const SocialIcon = social.icon;

                                return (
                                    <a
                                        href={social.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        key={social.name}
                                        className="contact-social-link"
                                        data-reveal="repeat"
                                        style={{
                                            "--reveal-delay": `${index * 100}ms`
                                        }}
                                    >
                                        <SocialIcon />

                                        <div>
                                            <strong>
                                                {social.name}
                                            </strong>

                                            <span>
                                                {social.username}
                                            </span>
                                        </div>

                                        <FiArrowUpRight />
                                    </a>
                                );
                            })}
                        </div>

                    </div>

                    <div
                        className="contact-form-wrapper"
                        data-reveal="repeat"
                    >

                        <div
                            className="contact-form-heading"
                            data-reveal="repeat"
                        >
                            <span className="contact-kicker">
                                HAVE SOMETHING TO SAY?
                            </span>

                            <h2>
                                SEND ME A
                                <span> MESSAGE.</span>
                            </h2>

                            <p>
                                Fill out the form and tell me about
                                your project or enquiry.
                            </p>
                        </div>

                        <form
                            className="contact-form"
                            onSubmit={handleSubmit}
                        >

                            <div
                                className="contact-input-row"
                                data-reveal="repeat"
                            >

                                <div className="contact-field">
                                    <label htmlFor="name">
                                        YOUR NAME
                                    </label>

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="email">
                                        EMAIL ADDRESS
                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <div
                                className="contact-field"
                                data-reveal="repeat"
                            >
                                <label htmlFor="subject">
                                    SUBJECT
                                </label>

                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    placeholder="What is this regarding?"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div
                                className="contact-field"
                                data-reveal="repeat"
                            >
                                <label htmlFor="message">
                                    YOUR MESSAGE
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder="Tell me about your project..."
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="contact-submit"
                                data-reveal="repeat"
                            >
                                SEND MESSAGE
                                <FiSend />
                            </button>

                        </form>

                    </div>

                </section>

            </div>
        </main>
    );
}

export default Contact;
