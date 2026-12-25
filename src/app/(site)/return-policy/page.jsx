import '@/styles/policy.css';
import { getSiteUrl } from '@/lib/siteUrl';

export const metadata = {
  title: 'Return & Refund Policy – Home Pride Adhesive Pvt. Ltd.',
  description:
    'At Home Pride Adhesive Pvt. Ltd., we strive to ensure complete customer satisfaction with our products. If you are not fully satisfied with your purchase, we offer a simple and transparent return and refund policy.',
};

export default function ReturnPolicyPage() {
  const siteUrl = getSiteUrl();

  return (
    <main className="hp-policy-page">
      <section className="hp-policy-hero">
        <div className="hp-policy-container">
          <p className="hp-policy-eyebrow">Policy</p>
          <h1>Return &amp; Refund Policy</h1>
          <div className="hp-policy-divider" aria-hidden="true" />
        </div>
      </section>

      <section className="hp-policy-body">
        <div className="hp-policy-container hp-policy-sections">
          <article className="hp-policy-card">
            <h2>Overview</h2>
            <p>
              At Home Pride Adhesive Pvt. Ltd., we strive to ensure complete customer satisfaction with our products. If you are not fully satisfied with your purchase, we offer a simple and transparent return and refund policy.
            </p>
          </article>

          <article className="hp-policy-card">
            <h2>Return Eligibility</h2>
            <p>You may request a return under the following conditions:</p>
            <ul>
              <li>The product is damaged, defective, or incorrect at the time of delivery</li>
              <li>The return request is made within 7 days of delivery</li>
              <li>The product is unused, in original condition, and in its original packaging</li>
              <li>Proof of purchase (invoice or order ID) is available</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Non-Returnable Items</h2>
            <p>The following items are not eligible for return:</p>
            <ul>
              <li>Products that have been used, opened, or partially consumed</li>
              <li>Items damaged due to improper handling or storage after delivery</li>
              <li>Clearance or special discounted items (if applicable)</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Return Process</h2>
            <p>To initiate a return:</p>
            <ul>
              <li>
                Contact our support team at{' '}
                <a href="mailto:inquiry@homepride.in">inquiry@homepride.in</a>
              </li>
              <li>Provide your order ID and reason for return</li>
              <li>Our team will verify your request and arrange pickup (if applicable)</li>
              <li>Once approved, the product must be handed over in original packaging</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Refund Policy</h2>
            <ul>
              <li>Refunds are processed after inspection and approval of the returned product</li>
              <li>Approved refunds will be credited within 5–7 business days</li>
              <li>Refunds will be issued to the original payment method</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Return Shipping</h2>
            <ul>
              <li>We offer free return shipping for eligible returns</li>
              <li>In some cases, customers may be required to ship the product to our facility</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Replacement Policy</h2>
            <ul>
              <li>Replacement is available for defective or damaged products</li>
              <li>Replacement will be processed once the returned item is received and verified</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Cancellation Policy</h2>
            <ul>
              <li>Orders can be cancelled before dispatch</li>
              <li>Once shipped, cancellation is not possible, but returns can be requested after delivery</li>
            </ul>
          </article>

          <article className="hp-policy-card">
            <h2>Contact Us</h2>
            <p>For any queries related to returns and refunds, please contact:</p>
            <p>
              Home Pride Adhesive Pvt. Ltd. Email:{' '}
              <a href="mailto:support@homepride.in">support@homepride.in</a> Website:{' '}
              <a href={siteUrl}>{siteUrl}</a>
            </p>
          </article>

          <article className="hp-policy-card">
            <h2>Important Notes</h2>
            <ul>
              <li>Return approval is subject to inspection and verification</li>
              <li>The company reserves the right to refuse returns that do not meet policy conditions</li>
              <li>This policy complies with Google Merchant Center guidelines</li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
