import React from 'react';

function LandingPage({ history }) {
  const handleAccept = () => {
    const checkbox = document.getElementById('tc-confirm');
    if (checkbox && checkbox.checked) {
      history.push('/products');
    } else {
      alert('Please read and accept the Terms and Conditions before proceeding.');
    }
  };

  return (
    <div className="landing-page">
      <div className="tc-container">
        <h2>Terms &amp; Conditions</h2>
        <div className="tc-content">
          <p><strong>IMPORTANT NOTICE: PLEASE READ THESE TERMS AND CONDITIONS CAREFULLY BEFORE PROCEEDING.</strong></p>

          <h3>1. General</h3>
          <p>
            These Terms and Conditions ("Terms") govern your access to and use of the Structured Deposit
            Products information platform ("Platform"). By accessing or using this Platform, you agree to
            be bound by these Terms.
          </p>

          <h3>2. Product Information</h3>
          <p>
            The information provided on this Platform is for general informational purposes only. It does
            not constitute an offer, solicitation, or recommendation to purchase any structured deposit
            product. All product details, including but not limited to yields, tenors, and protection
            ratios, are indicative and subject to change without prior notice.
          </p>

          <h3>3. Risk Disclosure</h3>
          <p>
            Structured deposits are NOT conventional bank deposits. They are complex financial products
            that involve derivatives. The return on your structured deposit may vary depending on the
            performance of the underlying asset(s). In the worst case, you may receive significantly
            less than your original investment amount, or in some cases, lose your entire principal.
          </p>
          <p>
            You should carefully consider whether structured deposits are suitable for you in light of
            your financial situation, investment experience, investment objectives, and risk tolerance.
            You should seek independent professional advice if you are in doubt.
          </p>

          <h3>4. Suitability</h3>
          <p>
            By proceeding, you confirm that you have read and understood the risk disclosures set out
            above, and that you have the financial ability to bear the risks associated with structured
            deposit products.
          </p>

          <h3>5. No Guarantee of Returns</h3>
          <p>
            Past performance is not indicative of future results. Any projected returns shown are
            estimates only and are not guaranteed. Actual returns may be higher or lower than
            projected.
          </p>

          <h3>6. Confidentiality</h3>
          <p>
            All information on this Platform is confidential and proprietary. You agree not to
            reproduce, distribute, or disclose any product information to third parties without
            prior written consent.
          </p>

          <h3>7. Governing Law</h3>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the
            Hong Kong Special Administrative Region.
          </p>
        </div>

        <div className="tc-actions">
          <label className="checkbox-label">
            <input type="checkbox" id="tc-confirm" />
            <span>I have read, understood, and agree to the Terms and Conditions above, including the Risk Disclosure.</span>
          </label>
          <button className="btn-accept" onClick={handleAccept}>
            Accept &amp; View Products
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
