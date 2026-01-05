import "./Events.css";

export default function Events() {
    return (
        <section className="events">
            <h2>
                Technical <span>Events</span>
            </h2>

            <p className="events-sub">
                HASH brings together innovation, problem-solving, and creativity
                through a carefully curated set of technical events designed to
                challenge and inspire students across all domains of computer
                science and technology.
            </p>

            <div className="events-grid">
                <div className="event-card">
                    <h3>Hackathon</h3>
                    <p>
                        A 24-hour intensive coding marathon where teams ideate,
                        design, and develop innovative solutions to real-world
                        challenges using modern technologies.
                    </p>
                </div>

                <div className="event-card">
                    <h3>Coding Challenge</h3>
                    <p>
                        A competitive programming contest that tests logical
                        thinking, algorithmic efficiency, and problem-solving
                        skills under time constraints.
                    </p>
                </div>

                <div className="event-card">
                    <h3>Capture The Flag</h3>
                    <p>
                        A cybersecurity-focused competition featuring challenges
                        in cryptography, reverse engineering, forensics, and
                        vulnerability exploitation.
                    </p>
                </div>

                <div className="event-card">
                    <h3>Tech Quiz</h3>
                    <p>
                        An engaging quiz event covering emerging technologies,
                        computer science fundamentals, and the latest trends in
                        the tech industry.
                    </p>
                </div>

                <div className="event-card">
                    <h3>UI/UX Design Sprint</h3>
                    <p>
                        A creative design challenge where participants craft
                        intuitive user interfaces and experiences based on real
                        product problem statements.
                    </p>
                </div>

                <div className="event-card">
                    <h3>Paper Presentation</h3>
                    <p>
                        A platform for students to present innovative research
                        ideas, technical concepts, and futuristic solutions in
                        front of an expert panel.
                    </p>
                </div>
            </div>
        </section>
    );
}
