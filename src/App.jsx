
import { useState } from 'react';
import './App.css';
import InvitationPage from './components/InvitationPage';

function App() {
  const [isOpened, setIsOpened] = useState(false);

  if (isOpened) {
    return <InvitationPage />;
  }

  return (
    <main className="welcome-screen">
      <div className="top-decoration">
        <span>✦</span>
        <span>◆</span>
        <span>✦</span>
        <span>◆</span>
        <span>✦</span>
      </div>

      <div className="gold-particles">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="side-ornament left">✥</div>
      <div className="side-ornament right">✥</div>

      <section className="invitation-card">
        <div className="card-inner-border">
          <div className="cross-emblem">✝</div>

          <div className="invitation-label">
            WEDDING INVITATION
          </div>

          <p className="intro">
            With great joy, together with our families,
            <br />
            we invite you to celebrate the wedding of
          </p>

          <h1>MELWIN</h1>

          <div className="name-divider">
            ✦ <span>&</span> ✦
          </div>

          <h1>AROWLISI</h1>

          <div className="wedding-date">
            22 JANUARY 2027
          </div>

          <p className="venue">
            Sacred Heart Church · Pudukkottai
          </p>

          <button
            className="open-button"
            onClick={() => setIsOpened(true)}
          >
            ✨ TAP TO OPEN INVITATION ✨
          </button>
        </div>
      </section>

      <p className="footer-text">
        A NEW JOURNEY · A BEAUTIFUL BEGINNING
      </p>
    </main>
  );
}

export default App;
