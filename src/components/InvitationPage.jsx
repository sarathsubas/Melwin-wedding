
import { useEffect, useState } from 'react';
import './InvitationPage.css';

const weddingDate = new Date('2027-01-22T09:30:00+05:30');

const churchMap =
  'https://www.google.com/maps/search/?api=1&query=Sacred+Heart+Church%2C+Pudukkottai%2C+Tamil+Nadu';

const receptionMap =
  'https://maps.app.goo.gl/td7iwwwC8jYS3L3E7';

function CrossIcon() {
  return (
    <svg
      viewBox="0 0 32 48"
      width="1em"
      height="1.5em"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M13 2h6v13h11v6H19v25h-6V21H2v-6h11z"
        fill="currentColor"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="10"
        r="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 17 17 7M7 7h10v10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

function PageStars() {
  return (
    <div className="page-stars" aria-hidden="true">
      <span className="star star-one">✧</span>
      <span className="star star-two">♡</span>
      <span className="star star-three"></span>
      <span className="star star-four">✦</span>
      <span className="star star-five">✧</span>
      <span className="star star-six">✧</span>
    </div>
  );
}

function InvitationPage({
  onBackToCover,
  isMusicOn,
  onToggleMusic,
}) {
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
      {/* TOP CONTROLS */}
      <div className="invitation-toolbar">
        <button
          type="button"
          className="toolbar-button envelope-cover-button"
          onClick={() => onBackToCover?.()}
        >
          <span>✉</span>
          ENVELOPE COVER
        </button>
      </div>

      <div className="invitation-sections">
        {/* PAGE 1 - COUPLE INTRODUCTION */}
        <section className="invitation-card couple-section">
          <PageStars />

          <div className="card-content">
            <div className="top-cross">
              <CrossIcon />
            </div>

            {showConfetti && <ConfettiBurst />}

            <p className="section-eyebrow">
              TOGETHER WITH THEIR FAMILIES
            </p>

            {/* TOP NAMES - STACKED, ORIGINAL FONT SIZE */}
            <h1
              className="couple-title"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  color: 'var(--burgundy)',
                  fontStyle: 'normal',
                }}
              >
                MELWIN
              </span>

              <span
                style={{
                  color: 'var(--gold)',
                  fontStyle: 'normal',
                  lineHeight: 1.05,
                  margin: '2px 0',
                }}
                aria-hidden="true"
              >
                ♡
              </span>

              <span
                style={{
                  color: 'var(--burgundy)',
                  fontStyle: 'normal',
                }}
              >
                AROWLISI
              </span>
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
          </div>
        </section>

        {/* PAGE 2 - CHURCH CEREMONY */}
        <section className="invitation-card church-section">
          <PageStars />

          <div className="card-content church-content">
            <div className="top-cross">
              <CrossIcon />
            </div>

            <p className="section-eyebrow">
              THE SACRED UNION
            </p>

            <h2 className="section-title">
              The Wedding Ceremony
            </h2>

            <div className="gold-divider" />

            <div className="church-details">
              <h3>Sacred Heart Church</h3>

              <p className="location-text">
                Pudukkottai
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
                src="/images/church-exterior.png"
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
                  <span>
                    <LocationIcon />
                  </span>
                  GET DIRECTIONS
                  <span className="button-arrow">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 3 - RECEPTION */}
        <section className="invitation-card reception-section">
          <PageStars />

          <div className="card-content">
            <div className="top-cross">
              <CrossIcon />
            </div>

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

            <div className="gold-divider" />

            <div className="venue-card">
              <img
                src="/images/maharaj-mahal.png"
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
                  <span>
                    <LocationIcon />
                  </span>
                  GET DIRECTIONS
                  <span className="button-arrow">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 4 - COUNTDOWN */}
        <section className="invitation-card countdown-section">
          <PageStars />

          <div className="card-content closing-content">
            <div className="closing-top-ornament">
              <CrossIcon />
            </div>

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
          </div>
        </section>

        {/* PAGE 5 - BIBLE VERSE */}
        <section className="invitation-card verse-section">
          <PageStars />

          <div className="card-content verse-content">
            <div className="verse-cross">
              <CrossIcon />
            </div>

            <p className="verse-heading">
              A BLESSING FOR OUR JOURNEY
            </p>

            <div className="bible-verse-card">
              <p>
                “Therefore what God has joined together,
                let no one separate.”
              </p>

              <span>MATTHEW 19:6</span>
            </div>
          </div>
        </section>

        {/* PAGE 6 - CLOSING */}
        <section className="invitation-card final-section">
          <PageStars />

          <div className="card-content final-content">
            <div className="closing-top-ornament">♡</div>

            <p className="closing-message">
              Your presence and blessings will make our day
              even more special.
            </p>

            <div className="closing-bottom">
              {/* BOTTOM NAMES - SINGLE LINE */}
              <h2
                className="closing-names"
                style={{
                  fontSize: 'clamp(18px, 4.8vw, 30px)',
                  whiteSpace: 'nowrap',
                }}
              >
                MELWIN <span>&</span> AROWLISI
              </h2>

              <p className="footer-message">
                WITH LOVE AND BLESSINGS
              </p>
            </div>

            <div className="closing-bottom-ornament">♡</div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default InvitationPage;
