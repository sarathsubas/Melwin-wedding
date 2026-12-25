
import { useRef, useState } from 'react';
import './App.css';
import InvitationPage from './components/InvitationPage';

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

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMusicOn) {
      audio.pause();
      setIsMusicOn(false);
      return;
    }

    try {
      await audio.play();
      setIsMusicOn(true);
    } catch (error) {
      console.error('Music playback failed:', error);
      setIsMusicOn(false);
    }
  };

  // Always open the invitation from the top.
  const openInvitation = () => {
    setIsOpened(true);

    window.requestAnimationFrame(() => {
      const html = document.documentElement;
      const previousScrollBehavior = html.style.scrollBehavior;

      html.style.scrollBehavior = 'auto';

      window.scrollTo(0, 0);
      html.scrollTop = 0;
      document.body.scrollTop = 0;

      window.requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        html.scrollTop = 0;
        document.body.scrollTop = 0;

        html.style.scrollBehavior = previousScrollBehavior;
      });
    });
  };

  // Return to the envelope cover from any invitation scroll position.
  const returnToCover = () => {
    setIsOpened(false);

    window.requestAnimationFrame(() => {
      const html = document.documentElement;
      const previousScrollBehavior = html.style.scrollBehavior;

      html.style.scrollBehavior = 'auto';

      window.scrollTo(0, 0);
      html.scrollTop = 0;
      document.body.scrollTop = 0;

      window.requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        html.scrollTop = 0;
        document.body.scrollTop = 0;

        html.style.scrollBehavior = previousScrollBehavior;
      });
    });
  };

  return (
    <div className="app-shell">
      <audio
        ref={audioRef}
        src="/music/mudhal-nee-mudivum-nee.mp3"
        loop
        preload="none"
        onPlay={() => setIsMusicOn(true)}
        onPause={() => setIsMusicOn(false)}
      />

      {/* ONE FIXED MUSIC BUTTON FOR BOTH SCREENS */}
      <button
        type="button"
        className="global-music-button"
        onClick={toggleMusic}
        aria-label={isMusicOn ? 'Turn music off' : 'Turn music on'}
        aria-pressed={isMusicOn}
      >
        <span>{isMusicOn ? '♫' : '♪'}</span>
        Music: {isMusicOn ? 'ON' : 'OFF'}
      </button>

      {isOpened ? (
        <InvitationPage
          onBackToCover={returnToCover}
        />
      ) : (
        <main className="welcome-screen">
          <div className="background-florals" aria-hidden="true">
            <span className="heart-decoration heart-top-left">♥</span>
            <span className="flower flower-top-right">❀</span>
            <span className="flower flower-bottom-left">❀</span>
            <span className="heart-decoration heart-bottom-right">♥</span>
            <span className="background-cross">
              <CrossIcon />
            </span>
          </div>

          <div className="top-garland" aria-hidden="true">
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
          </div>

          <div className="background-frame" aria-hidden="true">
            <span className="side-flower side-flower-left">✥</span>
            <span className="side-flower side-flower-right">✥</span>
          </div>

          <section className="invitation-card">
            <div className="card-inner-border">
              <div className="card-top-line">
                <span>✦</span>
              </div>

              <div className="cross-emblem">
                <CrossIcon />
              </div>

              <div className="invitation-label">
                WEDDING INVITATION
              </div>

              <p className="intro">
                With great joy, together with our families,
                <br />
                cordially invite you to celebrate the wedding of
              </p>

              <h1 className="person-name">MELWIN</h1>

              <div className="name-divider">
                <span>❧</span>
                <strong>&</strong>
                <span>❧</span>
              </div>

              <h1 className="person-name second-name">
                AROWLISI
              </h1>

              <div className="wedding-date">
                <span className="calendar-icon">▦</span>
                22 JANUARY 2027
              </div>

              <p className="venue">
                <span>
                  <LocationIcon />
                </span>
                Sacred Heart Church · Pudukkottai
              </p>

              <button
                type="button"
                className="open-button"
                onClick={openInvitation}
              >
                <span>✧</span>
                TAP TO OPEN INVITATION
                <span>✧</span>
              </button>

              <p className="card-footer">
                A NEW JOURNEY · A BEAUTIFUL BEGINNING
              </p>
            </div>
          </section>

          <div className="bottom-floral-decoration" aria-hidden="true">
            <span>✿</span>
            <span>✧</span>
            <span>✿</span>
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
