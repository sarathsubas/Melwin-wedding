
import { useEffect, useState } from 'react';
import './InvitationPage.css';

const weddingDate = new Date('2027-01-22T09:30:00+05:30');

const churchMap =
  'https://www.google.com/maps/search/?api=1&query=Sacred+Heart+Church%2C+9RGF%2BVXJ%2C+Marthandapuram%2C+Pudukkottai%2C+Tamil+Nadu+622001';

const receptionMap =
  'https://maps.app.goo.gl/td7iwwwC8jYS3L3E7';

function getTimeLeft() {
  const difference = weddingDate.getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

/* Gold confetti burst below the cross */
function ConfettiBurst() {
  const particles = Array.from({ length: 48 }, (_, i) => {
    const angle = (i / 48) * Math.PI * 2;
    const distance = 100 + ((i * 37) % 190);

    return {
      id: i,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance + 100,
      rotation: (i * 83) % 720,
      delay: (i % 8) * 0.035,
      size: 5 + (i % 5),
    };
  });

  return (
    <div className="confetti-burst" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`confetti-piece confetti-piece-${particle.id % 4}`}
          style={{
            '--dx': `${particle.dx}px`,
            '--dy': `${particle.dy}px`,
            '--rotation': `${particle.rotation}deg`,
            '--delay': `${particle.delay}s`,
            '--size': `${particle.size}px`,
          }}
        />
      ))}
    </div>
  );
}

/* Decorative stars on each page */
function PageStars() {
  return (
    <div className="page-stars" aria-hidden="true">
      <span className="star star-one">✦</span>
      <span className="star star-two">✦</span>
      <span className="star star-three">✧</span>
      <span className="star star-four">✦</span>
      <span className="star star-five">✧</span>
      <span className="star star-six">✦</span>
    </div>
  );
}

function InvitationPage() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="invitation-page">

      {/* PAGE 1 - COUPLE INTRODUCTION */}
      <section className="couple-section">
        <PageStars />

        <div className="top-cross">✝</div>

        {showConfetti && <ConfettiBurst />}

        <p className="section-eyebrow">
          TOGETHER WITH THEIR FAMILIES
        </p>

        <h1 className="couple-title">
          Melwin <span>&</span> Arowlisi
        </h1>

        <p className="couple-subtitle">
          Joyfully invite you to celebrate their wedding
        </p>

        <div className="couple-photo-frame">
          <img
            src="/images/couple-traditional.PNG"
            alt="Melwin and Arowlisi"
            className="couple-photo"
          />
        </div>

        <p className="couple-blessing">
          Two hearts, one love, one beautiful beginning.
        </p>
      </section>

      {/* PAGE 2 - CHURCH WEDDING */}
      <section className="church-section">
        <PageStars />

        <div className="church-content">
          <div className="top-cross">✝</div>

          <p className="section-eyebrow">
            THE SACRED UNION
          </p>

          <h2 className="section-title">
            The Wedding Ceremony
          </h2>

          <div className="gold-divider"></div>

          <div className="church-details">
            <h3>Sacred Heart Church</h3>

            <p className="location-text">
              Marthandapuram, Pudukkottai
            </p>

            <p className="church-address">
              9RGF+VXJ, Pudukkottai,
              Tamil Nadu 622001
            </p>

            <div className="event-date">
              <span>FRIDAY</span>
              <strong>22</strong>
              <span>JANUARY 2027</span>
            </div>

            <p className="event-time">
              9:30 AM – 10:30 AM
            </p>
          </div>

          <div className="church-photo-frame">
            <img
              src="/images/church-exterior.jpeg"
              alt="Sacred Heart Church, Pudukkottai"
              className="church-photo"
            />

            <div className="church-photo-footer">
              <p className="venue-caption">
                JOIN US FOR THE SACRED CELEBRATION
              </p>

              <a
                href={churchMap}
                target="_blank"
                rel="noreferrer"
                className="directions-button"
              >
                <span>⌖</span>
                GET DIRECTIONS
                <span className="button-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 3 - RECEPTION VENUE */}
      <section className="reception-section">
        <PageStars />

        <div className="top-cross">✝</div>

        <p className="section-eyebrow">
          THE CELEBRATION CONTINUES
        </p>

        <p className="reception-intro">
          Reception to follow at
        </p>

        <h2 className="reception-title">
          MAHARAJ MAHAL
        </h2>

        <p className="reception-location">
          PUDUKKOTTAI
        </p>

        <div className="gold-divider"></div>

        <div className="venue-card">
          <img
            src="/images/maharaj-mahal.webp"
            alt="Maharaj Mahal reception venue"
            className="venue-photo"
          />

          <div className="venue-card-content">
            <p className="venue-caption">
              WE LOOK FORWARD TO CELEBRATING WITH YOU
            </p>

            <a
              href={receptionMap}
              target="_blank"
              rel="noreferrer"
              className="directions-button"
            >
              <span>⌖</span>
              GET DIRECTIONS
              <span className="button-arrow">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* PAGE 4 - COUNTDOWN AND BLESSING */}
      <section className="countdown-section">
        <PageStars />

        <div className="closing-frame">
          <div className="closing-top-ornament">✦</div>

          <div className="closing-heading-row">
            <img
              src="/images/couple-wedding.PNG"
              alt="Melwin and Arowlisi"
              className="closing-couple-photo"
            />

            <div className="closing-heading">
              <p className="section-eyebrow">
                A NEW CHAPTER BEGINS
              </p>

              <h2>Until We Say I Do</h2>
            </div>
          </div>

          <p className="countdown-intro">
            Counting down to our special day
          </p>

          <div className="countdown-grid">
            <div className="countdown-item">
              <strong>{timeLeft.days}</strong>
              <span>DAYS</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.hours).padStart(2, '0')}</strong>
              <span>HOURS</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.minutes).padStart(2, '0')}</strong>
              <span>MINUTES</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.seconds).padStart(2, '0')}</strong>
              <span>SECONDS</span>
            </div>
          </div>

          <div className="closing-divider">
            <span>✦</span>
          </div>

          <div className="bible-verse-card">
            <div className="verse-cross">✝</div>

            <p>
              “Therefore what God has joined together,
              let no one separate.”
            </p>

            <span>MATTHEW 19:6</span>
          </div>

          <p className="closing-message">
            Your presence and blessings will make our day
            even more special.
          </p>

          <div className="closing-bottom">
            <h2 className="closing-names">
              Melwin <span>&</span> Arowlisi
            </h2>

            <p className="footer-message">
              WITH LOVE AND BLESSINGS
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default InvitationPage;
