import { useEffect } from 'react';
import { mountBalance } from './balance-engine';

/**
 * React shell for the "Balance de Liderazgo 2026" test.
 * Renders the same static markup as the original HTML; the original script
 * (balance-engine.ts) then takes over these nodes by id, exactly as before.
 */
export default function BalanceApp() {
  useEffect(() => {
    mountBalance();
  }, []);

  return (
    <>
      <header id="top" className="hide">
        <div className="row">
          <img id="lg" alt="Puedes Ser Más" />
          <div className="brand">
            PUEDES
            <br />
            SER <b>MÁS</b>
          </div>
          <div id="meta">
            0%<small></small>
          </div>
        </div>
        <div id="bar">
          <i></i>
        </div>
      </header>
      {/* .stage centers the screen and keeps the nav right below the content */}
      <div className="stage">
        <main id="app"></main>
        <nav className="nav off" id="nav">
          <div className="row">
            <button className="btn back" id="bk" aria-label="Volver">
              ←
            </button>
            <button className="btn go" id="nx">
              Continuar
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
