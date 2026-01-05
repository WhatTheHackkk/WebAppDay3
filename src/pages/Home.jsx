import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Home.css";

export default function Home() {
    return (
        <section className="home">
            <div className="home-content">
                <h1 className="hash-title">
                    <span className="hash-glitch" data-text="HASH">
                        HASH
                    </span>
                </h1>

                <h2 className="home-subtitle">
                    Technical Fest of <span>CSE, MBCET</span>
                </h2>

                <p className="home-description">
                    HASH is a celebration of innovation, creativity, and technical
                    excellence. Bringing together developers, designers, hackers,
                    and tech enthusiasts, HASH provides a platform to explore
                    cutting-edge technologies, solve real-world problems, and
                    collaborate with brilliant minds.
                </p>

                <p className="home-description secondary">
                    From intense hackathons and competitive coding challenges to
                    cybersecurity battles and design sprints, HASH is crafted to
                    ignite curiosity, push boundaries, and foster the hacker
                    mindset.
                </p>

                <div className="home-links">
                    <a
                        href="https://www.linkedin.com/in/roshvinroshan7/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="home-link"
                    >
                        <FaLinkedin />
                        <span>Connect on LinkedIn</span>
                    </a>

                    <span className="link-divider">|</span>

                    <a
                        href="https://github.com/WhatTheHackkk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="home-link"
                    >
                        <FaGithub />
                        <span>Check GitHub</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
