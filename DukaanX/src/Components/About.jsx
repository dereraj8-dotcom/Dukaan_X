import "./InfoPages.css";

function About() {
    return (
        <main className="info-page">
            <section className="info-hero">
                <span className="info-eyebrow">ABOUT DUKAANX</span>
                <h1>Shopping made simple.</h1>
                <p>
                    DukaanX brings everyday products together in one convenient
                    place, making it easier to discover what you need and shop
                    with confidence.
                </p>
            </section>

            <section className="info-card">
                <h2>Our purpose</h2>
                <p>
                    We created DukaanX to offer a straightforward online
                    shopping experience. Browse a range of categories, find
                    products using search and filters, and complete your order
                    through a simple checkout flow.
                </p>
            </section>

            <section className="info-values">
                <article className="info-card">
                    <h2>Easy to explore</h2>
                    <p>Search products and browse categories in one place.</p>
                </article>
                <article className="info-card">
                    <h2>Clear shopping</h2>
                    <p>Review your cart and order total before checkout.</p>
                </article>
                <article className="info-card">
                    <h2>Made for convenience</h2>
                    <p>Move from product discovery to order summary with ease.</p>
                </article>
            </section>
        </main>
    );
}

export default About;
