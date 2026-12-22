import "./InfoPages.css";

function Contact() {
    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name");
        const email = formData.get("email");
        const phone = formData.get("phone");
        const subject = formData.get("subject");
        const message = formData.get("message");
        const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\n${message}`;

        window.location.href =
            `mailto:support@dukaanx.com?subject=${encodeURIComponent(`DukaanX contact: ${subject}`)}` +
            `&body=${encodeURIComponent(body)}`;
    }

    return (
        <main className="info-page">
            <section className="info-hero">
                <span className="info-eyebrow">CONTACT & HELP</span>
                <h1>How can we help?</h1>
                <p>
                    Have a question about browsing, your cart, or checkout?
                    Reach out to the DukaanX team.
                </p>
            </section>

            <section className="contact-layout">
                <div className="contact-sidebar">
                    <div className="info-card contact-card">
                        <h2>Get in touch</h2>
                        <p>Send us your question and we’ll be happy to help.</p>
                        <p>
                            <strong>Email:</strong>{" "}
                            <a href="mailto:support@dukaanx.com">support@dukaanx.com</a>
                        </p>
                    </div>

                    <div className="info-card">
                        <h2>Quick help</h2>
                        <div className="help-item">
                            <h3>How do I add an item to my cart?</h3>
                            <p>Open Products and select “Add to Cart” on an item.</p>
                        </div>
                        <div className="help-item">
                            <h3>Where can I review my order?</h3>
                            <p>Open your Cart to check items and the order total.</p>
                        </div>
                        <div className="help-item">
                            <h3>How do I complete a purchase?</h3>
                            <p>Continue from your Cart to Checkout and place your order.</p>
                        </div>
                    </div>
                </div>

                <section className="info-card contact-form-card">
                    <h2>Send us a message</h2>
                    <p>Share a few details and we’ll help you with your question.</p>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="contact-form-row">
                            <div className="contact-field">
                                <label htmlFor="contact-name">Name</label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Your full name"
                                    minLength="2"
                                    required
                                />
                            </div>
                            <div className="contact-field">
                                <label htmlFor="contact-email">Email</label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="contact-form-row">
                            <div className="contact-field">
                                <label htmlFor="contact-phone">Phone <span>(optional)</span></label>
                                <input
                                    id="contact-phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="+1 555 123 4567"
                                    pattern="[0-9+() -]{7,20}"
                                    title="Enter a phone number using digits, spaces, +, parentheses, or hyphens."
                                />
                            </div>
                            <div className="contact-field">
                                <label htmlFor="contact-subject">Subject</label>
                                <input
                                    id="contact-subject"
                                    name="subject"
                                    type="text"
                                    placeholder="What can we help with?"
                                    required
                                />
                            </div>
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-message">Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows="6"
                                placeholder="Tell us a little more about your question..."
                                minLength="10"
                                required
                            />
                        </div>

                        <button type="submit" className="contact-submit">
                            Continue to Email
                        </button>
                    </form>

                    <p className="contact-form-note">
                        Your email app will open with the message prepared. Review and send it there.
                    </p>
                </section>
            </section>
        </main>
    );
}

export default Contact;
