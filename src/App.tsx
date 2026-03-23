import { useState, useEffect } from 'react'

function App() {
  const [timeLeft, setTimeLeft] = useState(30000); // 30 seconds in ms

  useEffect(() => {
    // 10ms interval for smooth milliseconds update
    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 10) {
          clearInterval(intervalId);
          return 0;
        }
        return prevTime - 10;
      });
    }, 10);

    return () => clearInterval(intervalId);
  }, []);

  // Format time
  const seconds = Math.floor(timeLeft / 1000);
  const milliseconds = Math.floor((timeLeft % 1000) / 10);

  const formattedSeconds = seconds.toString().padStart(2, '0');
  const formattedMs = milliseconds.toString().padStart(2, '0');

  return (
    <div className="mobile-container">
      <div className="hero-image-wrapper">
        <img src="/hero-image.jpg" alt="Mentorship" className="hero-image" />
        <div className="floating-badge">🔥 Топ Связка</div>
      </div>
      
      <h1 className="headline">
        Делай на таргете <br />
        <span className="marker-highlight">от 50к в день</span>
      </h1>
      
      <p className="subheadline">
        Используй <span className="text-highlight">нейросети</span>, работая в команде. Начни запускаться прямо сейчас, <strong className="alert-text">даже без знаний</strong>.
      </p>

      <div className="timer-container">
        <div className="timer-value">
          {formattedSeconds}<span className="timer-ms">:{formattedMs}</span>
        </div>
      </div>

      <button className="cta-button pulse">
        ОСТАВИТЬ ЗАЯВКУ 🚀
      </button>
    </div>
  )
}

export default App
