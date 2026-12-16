
import Hero from "../components/Homejsxfiles/Hero.jsx";
import About from "../components/Homejsxfiles/About.jsx";

export default function Home() {
    return (
        <main>
            {/* Home Section */}
            <section id="home">
                <Hero />
            </section>

            {/* About Us Section */}
            <section id="story" className="about-section">
                <About />
            </section>
        </main>
    );
}
