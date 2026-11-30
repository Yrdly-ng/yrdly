import Header from '@/components/header';
import Footer from '@/components/footer';
import { Leaderboard } from '@/components/campaigns/Leaderboard';
import { appLink } from '@/lib/app-links';
import './campaign.css';

export const metadata = {
  title: 'YRDLY × Small Businesses — Results Pending',
  description: 'The YRDLY × Small Businesses marketplace campaign has ended. Completed sales are being reviewed before final results and the winner are announced.',
  alternates: { canonical: '/campaigns/small-businesses' },
};

export default function CampaignPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="campaign-page">
        <section className="campaign-hero">
          <div className="wrap campaign-hero-grid">
            <div>
              <p className="campaign-eyebrow">YRDLY × SMALL BUSINESSES</p>
              <p className="campaign-eyebrow" role="status">CAMPAIGN CLOSED · RESULTS PENDING</p>
              <h1>That’s a wrap.<br /><span>Thank you.</span></h1>
              <p className="campaign-lead">
                The campaign has officially ended. Thank you to every business
                and customer who took part and supported local businesses.
              </p>
              <p>Campaign period: 1–30 November 2026 · Nigeria time</p>
              <div className="campaign-actions">
                <a className="campaign-solid" href="#leaderboard">View provisional leaderboard ↓</a>
                <a className="campaign-outline" href="#results-process">What happens next ↓</a>
              </div>
            </div>
            <div className="campaign-prize">
              <span>PRIZE POOL</span>
              <strong>₦500,000</strong>
              <p>Winner announcement pending</p>
              <small>
                Completed sales are being reviewed. Final standings and the
                winner will be published after verification.
              </small>
              <div className="campaign-seal" aria-hidden>THANK<br />YOU<br />FOR<br />SELLING.</div>
            </div>
          </div>
        </section>

        <div className="wrap campaign-body">
          <section id="results-process" className="campaign-steps" aria-label="What happens next">
            <article>
              <span>01</span>
              <h2>Campaign closed.</h2>
              <p>The qualifying sales period ended on 30 November 2026. New orders will not be added to this campaign.</p>
            </article>
            <article>
              <span>02</span>
              <h2>Sales review.</h2>
              <p>Eligible completed orders, refunds, disputes and campaign records are being checked before finalising the standings.</p>
            </article>
            <article>
              <span>03</span>
              <h2>Results next.</h2>
              <p>We’ll publish the final leaderboard and announce the winner once the review is complete.</p>
            </article>
          </section>

          <div id="leaderboard"><Leaderboard /></div>

          <section className="campaign-rules" aria-labelledby="campaign-rules">
            <div>
              <p className="campaign-eyebrow">A FAIR FINISH</p>
              <h2 id="campaign-rules">How results<br />are confirmed.</h2>
            </div>
            <ul>
              <li>Only qualifying Businessplace product orders placed and completed between 1 and 30 November 2026, Nigeria time, are eligible.</li>
              <li>One completed order adds one sale, regardless of item quantity or order value.</li>
              <li>Orders with a pending refund or dispute are reviewed before they can be counted. Refunded or reversed orders do not count.</li>
              <li>Self-purchases, test purchases and other transactions excluded by the campaign rules are not eligible.</li>
              <li>The final standings will be confirmed after the review. The leaderboard shown here remains provisional until then.</li>
              <li>The ₦500,000 prize is awarded according to the published campaign rules. Tied first-place businesses share the prize equally.</li>
            </ul>
          </section>

          <section className="campaign-bottom">
            <p className="campaign-eyebrow">YRDLY × SMALL BUSINESSES</p>
            <h2>Thank you for backing local.</h2>
            <p>We appreciate every business that took part and everyone who chose to shop local. We’ll be back with the final results after verification.</p>
            <div className="campaign-actions">
              <a href={appLink('/marketplace')} className="campaign-solid">Explore Businessplace ↗</a>
              <a href="https://wa.me/?text=Follow%20the%20YRDLY%20Small%20Businesses%20campaign%20results%3A%20https%3A%2F%2Fyrdly.ng%2Fcampaigns%2Fsmall-businesses" className="campaign-outline">Share results page ↗</a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
