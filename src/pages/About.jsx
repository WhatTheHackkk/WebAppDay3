import "./About.css";

export default function About() {
    return (
        <section className="about">
            <h2>
                About <span>HASH</span>
            </h2>

            <div className="about-content">
                <p>
                    HASH is the flagship technical fest hosted by the Department
                    of Computer Science and Engineering at Mar Baselios College
                    of Engineering and Technology (MBCET). Designed as a platform
                    for innovation and collaboration, HASH brings together some
                    of the brightest technical minds from across institutions.
                </p>

                <p>
                    The fest focuses on hands-on learning, real-world problem
                    solving, and exposure to modern technologies. Through events
                    like hackathons, coding challenges, and cybersecurity
                    competitions, participants are encouraged to push their
                    limits and explore beyond conventional academics.
                </p>

                <p>
                    HASH is more than just a competition — it is a celebration of
                    curiosity, creativity, and the hacker mindset. Every edition
                    aims to foster teamwork, leadership, and technical excellence
                    while creating unforgettable experiences for students.
                </p>
            </div>

            <div className="about-stats">
                <div className="stat-box">
                    <h3>500+</h3>
                    <p>Participants</p>
                </div>

                <div className="stat-box">
                    <h3>20+</h3>
                    <p>Colleges</p>
                </div>

                <div className="stat-box">
                    <h3>10+</h3>
                    <p>Technical Events</p>
                </div>
            </div>
        </section>
    );
}
