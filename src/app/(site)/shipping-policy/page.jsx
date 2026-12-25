import '@/styles/policy.css';
import { getSiteUrl } from '@/lib/siteUrl';

export const metadata = {
  title: 'Shipping Policy – Home Pride Adhesive Pvt. Ltd.',
  description:
    'At Home Pride Adhesive Pvt. Ltd., we are committed to delivering your orders quickly and safely across India. This Shipping Policy outlines our shipping process, timelines, and charges.',
};

export default function ShippingPolicyPage() {
  const siteUrl = getSiteUrl();

  return (
    <main className="hp-policy-page">
      <section className="hp-policy-hero">
        <div className="hp-policy-container">
          <p className="hp-policy-eyebrow">Policy</p>
          <h1>Shipping Policy</h1>
          <div className="hp-policy-divider" aria-hidden="true" />
        </div>
      </section>

      <section className="hp-policy-body">
        <div className="hp-policy-container hp-policy-sections">
          <article className="hp-policy-card">
            <h2>Overview</h2>
            <p>
              At Home Pride Adhesive Pvt. Ltd., we are committed to delivering your orders quickly and safely across India. This Shipping Policy outlines our shipping process, timelines, and charges.
            </p>
          </article>

          <article className="hp-policy-card">
            <h2>Shipping Coverage</h2>
            <ul>
              <li>We currently ship products across India</li>
              <li>For bulk or international orders, please contact our support team</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Order Processing Time</h2>
            <ul>
              <li>Orders are processed within 1–2 business days after confirmation</li>
              <li>Orders placed on weekends or holidays will be processed on the next working day</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Delivery Time</h2>
            <ul>
              <li>Estimated delivery time: 2–5 business days depending on location</li>
              <li>Remote areas may take slightly longer</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Shipping Charges</h2>
            <ul>
              <li>Free shipping on all standard orders</li>
              <li>Additional charges may apply for bulk or urgent deliveries</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Order Tracking</h2>
            <ul>
              <li>Once your order is shipped, you will receive a tracking ID via email or SMS</li>
              <li>You can track your shipment through the courier partner’s website</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Delays</h2>
            <ul>
              <li>Delivery may be delayed due to unforeseen circumstances such as weather, logistics issues, or high demand</li>
              <li>We will keep you informed in case of significant delays</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Damaged or Lost Shipments</h2>
            <ul>
              <li>If your product arrives damaged, please report it within 48 hours of delivery</li>
              <li>In case of lost shipments, we will investigate and provide a replacement or refund</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Contact Us</h2>
            <p>For shipping-related queries, contact:</p>
            <p>
              Home Pride Adhesive Pvt. Ltd. Email:{' '}
              <a href="mailto:support@homepride.in">support@homepride.in</a> Website:{' '}
              <a href={siteUrl}>{siteUrl}</a>
            </p>
          </article>

          <article className="hp-policy-card">
            <h2>Important Notes</h2>
            <ul>
              <li>Delivery timelines are estimates and may vary</li>
              <li>Ensure correct address and contact details while placing the order</li>
              <li>This policy is aligned with Google Merchant Center requirements</li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
