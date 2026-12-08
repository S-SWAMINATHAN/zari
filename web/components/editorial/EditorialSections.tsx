import type { CSSProperties } from "react";
import { EDITORIAL_STUDIES } from "@/lib/assets/fashion-assets";
import { FabricExperience } from "@/components/fabric/FabricExperience";
import { EditorialMotion } from "./EditorialMotion";
import "./editorial.css";

export function EditorialSections() {
  return (
    <EditorialMotion>
      <main className="public-home">
        <section className="collection-intro" aria-labelledby="collection-intro-title">
          <div className="collection-intro-copy" data-reveal>
            <p className="section-kicker">The ZARI point of view</p>
            <h2 id="collection-intro-title">Clothing and fabric, considered together.</h2>
            <p>
              ZARI is a women’s clothing and fabrics manufacturer and wholesaler based in
              Udumalpet, Tamil Nadu. This editorial space explores colour, surface and
              movement through original development artwork.
            </p>
            <a className="text-link" href="#collection-studies">View the studies</a>
          </div>
          <div className="intro-art" role="img" aria-label="Original layered textile illustration">
            <span className="intro-art-fold intro-art-fold-one" />
            <span className="intro-art-fold intro-art-fold-two" />
            <span className="intro-art-thread" />
            <span className="intro-art-caption">Colour in motion</span>
          </div>
        </section>

        <section
          className="study-section"
          id="collection-studies"
          aria-labelledby="study-title"
        >
          <header className="section-heading" data-reveal>
            <div>
              <p className="section-kicker">An editorial exploration</p>
              <h2 id="study-title">A closer look at the details.</h2>
            </div>
            <p>
              These are visual studies, not product listings. Each begins with an
              original illustration that can later be replaced with approved ZARI
              photography.
            </p>
          </header>

          <div className="study-grid">
            {EDITORIAL_STUDIES.map((study, index) => (
              <article
                className={`study-card study-card-${index + 1}`}
                key={study.id}
                data-reveal
              >
                <div
                  className={`study-art study-art-${index + 1}`}
                  role="img"
                  aria-label={study.asset.alt}
                  style={
                    {
                      "--study-a": study.palette[0],
                      "--study-b": study.palette[1],
                      "--study-c": study.palette[2],
                    } as CSSProperties
                  }
                >
                  <span className="study-art-fold" />
                  <span className="study-art-border" />
                  <span className="study-art-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="study-art-note">Original development artwork</span>
                </div>
                <div className="study-card-copy">
                  <h3>{study.title}</h3>
                  <p>{study.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="fabric-section"
          id="textile-experience"
          aria-label="Interactive textile shader study"
        >
          <FabricExperience variant="editorial" />
        </section>

        <section className="material-section" aria-labelledby="material-title">
          <div className="material-copy" data-reveal>
            <p className="section-kicker">Surface, light, movement</p>
            <h2 id="material-title">The character is in the details.</h2>
            <p>
              Explore an abstract weave and a softly shifting surface. The scene is
              rendered in the browser with a lightweight shader; it is not a physical
              cloth simulation.
            </p>
          </div>
          <div className="material-notes" data-reveal>
            <div>
              <span className="material-rule material-rule-one" aria-hidden="true" />
              <h3>Colour</h3>
              <p>Move between a small set of considered tones.</p>
            </div>
            <div>
              <span className="material-rule material-rule-two" aria-hidden="true" />
              <h3>Surface</h3>
              <p>See the weave respond to light and gentle movement.</p>
            </div>
            <div>
              <span className="material-rule material-rule-three" aria-hidden="true" />
              <h3>Drape</h3>
              <p>Notice how highlights follow each changing fold.</p>
            </div>
          </div>
        </section>

        <section className="gallery-section" aria-labelledby="gallery-title">
          <header className="gallery-heading" data-reveal>
            <div>
              <p className="section-kicker">A moving palette</p>
              <h2 id="gallery-title">From shade to shade.</h2>
            </div>
            <span>Scroll to explore</span>
          </header>
          <div className="palette-gallery" aria-label="Original colour studies">
            <article className="palette-study palette-study-burgundy">
              <span className="palette-art" role="img" aria-label="Burgundy and gold textile illustration" />
              <h3>Royal burgundy</h3>
              <p>Colour study · original artwork</p>
            </article>
            <article className="palette-study palette-study-sage">
              <span className="palette-art" role="img" aria-label="Sage and ivory textile illustration" />
              <h3>Soft sage</h3>
              <p>Colour study · original artwork</p>
            </article>
            <article className="palette-study palette-study-ivory">
              <span className="palette-art" role="img" aria-label="Ivory and antique-gold textile illustration" />
              <h3>Ivory gold</h3>
              <p>Colour study · original artwork</p>
            </article>
            <article className="palette-study palette-study-peacock">
              <span className="palette-art" role="img" aria-label="Peacock-green and gold textile illustration" />
              <h3>Peacock green</h3>
              <p>Colour study · original artwork</p>
            </article>
          </div>
        </section>

        <section className="story-section" id="our-story" aria-labelledby="story-title">
          <div className="story-art" role="img" aria-label="Original illustration of folded fabric">
            <span className="story-fold story-fold-back" />
            <span className="story-fold story-fold-front" />
            <span className="story-stitch" />
          </div>
          <div className="story-copy" data-reveal>
            <p className="section-kicker">Rooted in Udumalpet</p>
            <h2 id="story-title">A local address for a wider world of cloth.</h2>
            <p>
              From Udumalpet, Tamil Nadu, ZARI makes and wholesales women’s clothing
              and fabrics. For collection details and availability, speak with the
              team directly.
            </p>
            <a className="text-link" href="tel:+919363325770">Call +91 93633 25770</a>
          </div>
        </section>

        <section className="wholesale-section" aria-labelledby="wholesale-title">
          <div className="wholesale-copy" data-reveal>
            <p className="section-kicker">Wholesale enquiries</p>
            <h2 id="wholesale-title">Let’s talk about what you need.</h2>
            <p>
              Contact ZARI for current collection information and wholesale
              enquiries. Product availability and terms are confirmed directly by
              the team.
            </p>
            <a className="wholesale-cta" href="tel:+919363325770">Speak with ZARI</a>
          </div>
          <div className="wholesale-mark" aria-hidden="true">Z</div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro" data-reveal>
            <p className="section-kicker">Get in touch</p>
            <h2 id="contact-title">A conversation starts here.</h2>
          </div>
          <div className="contact-details" data-reveal>
            <a href="tel:+919363325770">
              <span>Phone</span>
              <strong>+91 93633 25770</strong>
            </a>
            <a href="https://www.instagram.com/zari_udt/" target="_blank" rel="noreferrer">
              <span>Instagram</span>
              <strong>@zari_udt</strong>
            </a>
            <a
              href="https://wa.me/919363325770"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp ZARI at the provisional number"
            >
              <span>WhatsApp</span>
              <strong>Start an enquiry</strong>
            </a>
            <p>Udumalpet, Tamil Nadu, India</p>
          </div>
        </section>

        <footer className="editorial-footer">
          <a className="footer-wordmark" href="#" aria-label="ZARI home">ZARI</a>
          <p>Women’s clothing and fabrics · Udumalpet, Tamil Nadu</p>
          <div className="footer-links">
            <a href="#collection-studies">Collections</a>
            <a href="#textile-experience">Textiles</a>
            <a href="https://www.facebook.com/profile.php?id=61589547876751" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="/animation-lab">Animation lab</a>
          </div>
          <small>Original development artwork; not product photography.</small>
        </footer>
      </main>
    </EditorialMotion>
  );
}
