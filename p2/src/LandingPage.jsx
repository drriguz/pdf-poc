import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="landing-page">
      <div className="tc-container">
        <h2>Terms &amp; Conditions</h2>
        <div className="tc-content">
          <h3>1. General</h3>
          <p>
            This application is a demonstration of structured deposit product term sheet viewing.
            The products displayed are for illustrative purposes only and do not constitute
            an offer or solicitation to purchase any financial product.
          </p>
          <h3>2. Risk Disclosure</h3>
          <p>
            Structured deposits involve risks including but not limited to market risk,
            credit risk, and liquidity risk. Investors should carefully read the termsheet
            of each product before making an investment decision.
          </p>
          <h3>3. No Warranty</h3>
          <p>
            The information provided in this application is for reference only.
            We make no representation or warranty as to the accuracy or completeness
            of any information provided.
          </p>
          <h3>4. Suitability</h3>
          <p>
            Investors should ensure that any investment decision is consistent with their
            financial situation, investment experience, investment objectives, and risk tolerance.
          </p>
        </div>
        <div className="tc-actions">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <span>I have read and accept the Terms &amp; Conditions</span>
          </label>
          <Link
            to="/products"
            className={`btn-accept ${!accepted ? 'disabled' : ''}`}
            onClick={(e) => {
              if (!accepted) e.preventDefault();
            }}
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
