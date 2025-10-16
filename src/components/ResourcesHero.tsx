export default function ResourcesHero() {
  return (
    <>
      <style>{`

        .hero-gradient-text {
          background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-resource-tag {
          background: rgba(139, 92, 246, 0.1);
          backdrop-filter: blur(10px);
          padding: 0.5rem 1rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.875rem;
          border: 2px solid rgba(139, 92, 246, 0.3);
          transition: all 0.3s ease;
          cursor: default;
          color: #a78bfa;
        }

        .hero-resource-tag:hover {
          background: rgba(139, 92, 246, 0.2);
          border-color: rgba(139, 92, 246, 0.6);
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
          color: #c4b5fd;
        }

        .hero-btn {
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .hero-btn-primary {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          color: white;
          border: none;
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.4);
        }

        .hero-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(59, 130, 246, 0.6);
        }

        .hero-btn-secondary {
          background: transparent;
          color: #a78bfa;
          border: 2px solid #8b5cf6;
        }

        .hero-btn-secondary:hover {
          background: rgba(139, 92, 246, 0.1);
          border-color: #a78bfa;
          transform: translateY(-3px);
        }

        @keyframes hero-float-center {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.02); }
        }

        .hero-device-illustration {
          width: 500px;
          height: 500px;
          background: radial-gradient(ellipse at center, #1e1b4b 0%, #0f0b2e 100%);
          border-radius: 30px;
          box-shadow: 
            0 30px 60px rgba(139, 92, 246, 0.3), 
            0 0 100px rgba(139, 92, 246, 0.2),
            inset 0 0 100px rgba(139, 92, 246, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          border: 2px solid rgba(139, 92, 246, 0.3);
          padding: 2rem;
        }

        .hero-device-illustration::before {
          content: "";
          position: absolute;
          width: 150%;
          height: 150%;
          background: linear-gradient(45deg, transparent 30%, rgba(139, 92, 246, 0.08) 50%, transparent 70%);
          animation: hero-shine 4s infinite;
        }

        @keyframes hero-shine {
          0% { transform: translateX(-100%) translateY(-100%); }
          100% { transform: translateX(100%) translateY(100%); }
        }

        .hero-word-cloud {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: hero-cloudRotate 60s linear infinite;
        }

        @keyframes hero-cloudRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .hero-word {
          position: absolute;
          font-weight: bold;
          animation: hero-wordFloat 6s ease-in-out infinite;
          text-shadow: 0 0 20px currentColor;
          transition: all 0.3s ease;
        }

        .hero-word:hover {
          transform: scale(1.2) !important;
          filter: brightness(1.5);
        }

        @keyframes hero-wordFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes hero-glow {
          0%, 100% { text-shadow: 0 0 20px currentColor, 0 0 40px currentColor; }
          50% { text-shadow: 0 0 30px currentColor, 0 0 60px currentColor, 0 0 80px currentColor; }
        }

        .hero-resource-orbit {
          position: absolute;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          animation: hero-pulse 2s ease-in-out infinite;
          border: 3px solid rgba(139, 92, 246, 0.3);
        }

        @keyframes hero-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3); }
          50% { transform: scale(1.05); box-shadow: 0 15px 40px rgba(139, 92, 246, 0.5); }
        }

        @keyframes hero-orbit-1 {
          0% { top: -250px; left: 50%; transform: translate(-50%, 0); }
          25% { top: 50%; right: -250px; left: auto; transform: translate(0, -50%); }
          50% { bottom: -250px; left: 50%; top: auto; right: auto; transform: translate(-50%, 0); }
          75% { top: 50%; left: -250px; bottom: auto; transform: translate(0, -50%); }
          100% { top: -250px; left: 50%; transform: translate(-50%, 0); }
        }

        @keyframes hero-orbit-2 {
          0% { top: 50%; left: -250px; transform: translate(0, -50%); }
          25% { bottom: -250px; left: 50%; top: auto; transform: translate(-50%, 0); }
          50% { top: 50%; right: -250px; left: auto; bottom: auto; transform: translate(0, -50%); }
          75% { top: -250px; left: 50%; right: auto; transform: translate(-50%, 0); }
          100% { top: 50%; left: -250px; transform: translate(0, -50%); }
        }

        @keyframes hero-orbit-3 {
          0% { bottom: -250px; left: 50%; transform: translate(-50%, 0); }
          25% { top: 50%; left: -250px; bottom: auto; transform: translate(0, -50%); }
          50% { top: -250px; left: 50%; transform: translate(-50%, 0); }
          75% { top: 50%; right: -250px; left: auto; transform: translate(0, -50%); }
          100% { bottom: -250px; left: 50%; top: auto; right: auto; transform: translate(-50%, 0); }
        }

        @keyframes hero-orbit-4 {
          0% { top: 50%; right: -250px; transform: translate(0, -50%); }
          25% { top: -250px; left: 50%; right: auto; transform: translate(-50%, 0); }
          50% { top: 50%; left: -250px; transform: translate(0, -50%); }
          75% { bottom: -250px; left: 50%; top: auto; transform: translate(-50%, 0); }
          100% { top: 50%; right: -250px; left: auto; bottom: auto; transform: translate(0, -50%); }
        }

        @keyframes hero-orbit-5 {
          0% { top: -100px; right: -100px; }
          25% { top: -100px; left: -100px; right: auto; }
          50% { bottom: -100px; left: -100px; top: auto; }
          75% { bottom: -100px; right: -100px; left: auto; }
          100% { top: -100px; right: -100px; bottom: auto; }
        }

        @keyframes hero-slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes hero-fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 1024px) {
          .hero-device-illustration {
            width: 350px;
            height: 350px;
          }
        }
      `}</style>

      <div className="relative min-h-screen flex items-start justify-center overflow-hidden px-4 md:px-8 pt-20 pb-8" style={{ background: 'radial-gradient(ellipse at center, #1e3a8a 0%, #0f172a 70%)' }}>
        <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start relative z-10">
          <div className="text-white">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3" style={{ animation: 'hero-slideInLeft 1s ease-out', lineHeight: '1.8' }}>
              Resources That<br />
              <span className="hero-gradient-text">Empower Growth</span>
            </h1>
            
            <p className="text-lg md:text-xl mb-4 opacity-70 font-light text-gray-400" style={{ animation: 'hero-slideInLeft 1s ease-out 0.4s both' }}>
              comprehensive knowledge hub
            </p>

            <div className="flex flex-wrap gap-4 mb-5" style={{ animation: 'hero-slideInLeft 1s ease-out 0.2s both' }}>
              <div className="hero-resource-tag">Case Studies</div>
              <div className="hero-resource-tag">Blogs</div>
              <div className="hero-resource-tag">E-Papers</div>
              <div className="hero-resource-tag">White Papers</div>
              <div className="hero-resource-tag">Videos</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-5" style={{ animation: 'hero-slideInLeft 1s ease-out 0.6s both' }}>
              <a href="#resources" className="hero-btn hero-btn-primary">
                Explore Resources →
              </a>
              <a href="#subscribe" className="hero-btn hero-btn-secondary">
                Subscribe for Updates
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center opacity-70 text-gray-400" style={{ animation: 'hero-slideInLeft 1s ease-out 0.8s both' }}>
              <span className="flex items-center gap-2 text-sm md:text-base">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 font-bold">✓</span>
                Trusted by 100+ clients
              </span>
              <span className="flex items-center gap-2 text-sm md:text-base">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 font-bold">✓</span>
                Updated weekly with fresh insights
              </span>
            </div>
          </div>

          <div className="relative flex items-center justify-center" style={{ animation: 'hero-fadeIn 1s ease-out 0.5s both' }}>
            <div className="relative z-10" style={{ animation: 'hero-float-center 4s ease-in-out infinite' }}>
              <div className="hero-device-illustration">
                <div className="hero-word-cloud">
                  <div className="hero-word" style={{ fontSize: '3.5rem', color: '#6366f1', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'hero-wordFloat 6s ease-in-out infinite, hero-glow 2s ease-in-out infinite' }}>GROWTH</div>
                  <div className="hero-word" style={{ fontSize: '3rem', color: '#a855f7', top: '35%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'hero-wordFloat 6s ease-in-out infinite 0.5s' }}>EMPOWER</div>
                  <div className="hero-word" style={{ fontSize: '3.2rem', color: '#3b82f6', top: '65%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'hero-wordFloat 6s ease-in-out infinite 1s' }}>RESOURCES</div>
                  <div className="hero-word" style={{ fontSize: '1.8rem', color: '#10b981', top: '20%', left: '30%', transform: 'translate(-50%, -50%)', animation: 'hero-wordFloat 6s ease-in-out infinite 0.3s' }}>CASE STUDIES</div>
                  <div className="hero-word" style={{ fontSize: '1.8rem', color: '#059669', top: '20%', right: '20%', animation: 'hero-wordFloat 6s ease-in-out infinite 0.8s' }}>WHITE PAPERS</div>
                  <div className="hero-word" style={{ fontSize: '1.6rem', color: '#f59e0b', top: '45%', left: '15%', animation: 'hero-wordFloat 6s ease-in-out infinite 1.2s' }}>BLOGS</div>
                  <div className="hero-word" style={{ fontSize: '1.6rem', color: '#3b82f6', top: '45%', right: '15%', animation: 'hero-wordFloat 6s ease-in-out infinite 1.5s' }}>VIDEOS</div>
                  <div className="hero-word" style={{ fontSize: '1.5rem', color: '#ec4899', top: '75%', left: '20%', animation: 'hero-wordFloat 6s ease-in-out infinite 1.8s' }}>E-PAPERS</div>
                  <div className="hero-word" style={{ fontSize: '1.7rem', color: '#3b82f6', bottom: '15%', left: '50%', transform: 'translateX(-50%)', animation: 'hero-wordFloat 6s ease-in-out infinite 2s' }}>KNOWLEDGE</div>
                  <div className="hero-word" style={{ fontSize: '1rem', color: '#10b981', top: '12%', left: '50%', transform: 'translateX(-50%)', animation: 'hero-wordFloat 6s ease-in-out infinite 0.5s' }}>INSIGHTS</div>
                  <div className="hero-word" style={{ fontSize: '0.9rem', color: '#06b6d4', top: '28%', left: '55%', animation: 'hero-wordFloat 6s ease-in-out infinite 1.3s' }}>FRESH</div>
                  <div className="hero-word" style={{ fontSize: '0.9rem', color: '#3b82f6', top: '72%', right: '20%', animation: 'hero-wordFloat 6s ease-in-out infinite 1.6s' }}>UPDATED</div>
                  <div className="hero-word" style={{ fontSize: '0.85rem', color: '#06b6d4', bottom: '25%', right: '25%', animation: 'hero-wordFloat 6s ease-in-out infinite 2.2s' }}>WEEKLY</div>
                  <div className="hero-word" style={{ fontSize: '1rem', color: '#3b82f6', bottom: '8%', left: '25%', animation: 'hero-wordFloat 6s ease-in-out infinite 2.5s' }}>TRUSTED</div>
                  <div className="hero-word" style={{ fontSize: '1.1rem', color: '#3b82f6', bottom: '8%', right: '28%', animation: 'hero-wordFloat 6s ease-in-out infinite 2.8s' }}>HUB</div>
                  <div className="hero-word" style={{ fontSize: '0.85rem', color: '#3b82f6', top: '55%', left: '8%', animation: 'hero-wordFloat 6s ease-in-out infinite 0.9s' }}>COMPREHENSIVE</div>
                  <div className="hero-word" style={{ fontSize: '0.9rem', color: '#8b5cf6', top: '82%', left: '45%', animation: 'hero-wordFloat 6s ease-in-out infinite 3s' }}>100+ CLIENTS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
