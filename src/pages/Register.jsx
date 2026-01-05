import { useState } from "react";
import "./Register.css";

export default function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        college: "",
        phone: "",
        event: ""
    });

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log("Registration Data:", formData);

        alert("Registration submitted successfully!");
        setFormData({
            name: "",
            email: "",
            college: "",
            phone: "",
            event: ""
        });
    };

    return (
        <section className="register">
            <h2>
                Register for <span>HASH</span>
            </h2>

            <p className="register-sub">
                Secure your spot at HASH – the ultimate technical fest
                by CSE, MBCET.
            </p>

            <form className="register-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="college"
                    placeholder="College / Institution"
                    value={formData.college}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />

                <select
                    name="event"
                    value={formData.event}
                    onChange={handleChange}
                    required
                >
                    <option value="">
                        Select Event
                    </option>
                    <option value="hackathon">
                        Hackathon
                    </option>
                    <option value="coding">
                        Coding Challenge
                    </option>
                    <option value="ctf">
                        Capture The Flag
                    </option>
                    <option value="quiz">
                        Tech Quiz
                    </option>
                </select>

                <button type="submit">
                    Submit Registration
                </button>
            </form>
        </section>
    );
}
