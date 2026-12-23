import Image from "next/image";
import Link from "next/link";

// Replaces the old placeholder testimonials (they were never real reviews).
// The note quotes Raj's own words from the About page — keep the two in sync.
export function FounderNoteSection() {
  return (
    <section className="py-8 lg:py-10" style={{ background: "linear-gradient(160deg, #B8F0E6 0%, #D8F8F2 100%)" }}>
      <div className="mx-auto px-6" style={{ maxWidth: 880 }}>
        <div className="text-center mb-5 flex flex-col items-center gap-2">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider"
            style={{ background: "rgba(249,199,0,0.15)", color: "#b8860b" }}
          >
            A note from our founder
          </span>
          <h2
            style={{
              fontFamily: "'Baloo 2', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "var(--lf-dark)",
              lineHeight: 1.15,
            }}
          >
            Built by a parent, <span className="text-gradient-teal">for parents.</span>
          </h2>
        </div>

        <div
          className="rounded-3xl p-5 sm:p-7 flex flex-col sm:flex-row gap-5 items-start"
          style={{ background: "#fff", boxShadow: "0 4px 24px rgba(0,201,167,0.15)", borderLeft: "4px solid var(--lf-teal)" }}
        >
          <Image
            src="/raj-kothari.jpg"
            alt="Raj Kothari, Founder of Lalli Fafa"
            width={96}
            height={96}
            className="rounded-2xl flex-shrink-0"
          />
          <div className="flex flex-col gap-3">
            <p style={{ color: "rgba(45,45,45,0.8)", fontSize: "1rem", lineHeight: 1.75 }}>
              &ldquo;I grew up in a home where stories were everywhere: told by grandparents at night, woven into
              festivals, passed down without ever being written down. When my daughter was born, I wanted to give her
              that same feeling: a story just for her, in the languages she&apos;d grow up speaking. So I built Lalli
              Fafa: a place where every child can step into a story where they are the brave one, the one
              Lalli and Fafa turn to when things get tricky.&rdquo;
            </p>
            <p style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, color: "var(--lf-dark)" }}>
              Raj Kothari{" "}
              <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "var(--lf-teal)" }}>
                · Founder
              </span>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://www.youtube.com/@lallifafa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm"
                style={{ background: "#FF0000", color: "#fff", textDecoration: "none" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg> Watch Lalli &amp; Fafa on YouTube
              </a>
              <Link
                href="/about"
                className="inline-flex items-center px-4 py-2 rounded-full font-bold text-sm"
                style={{ background: "rgba(0,201,167,0.12)", color: "var(--lf-dark)", textDecoration: "none" }}
              >
                Read our story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
