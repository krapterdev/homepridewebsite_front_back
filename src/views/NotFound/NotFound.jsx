import Link from 'next/link';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import '@/views/Products/ProductDetails.css';

export default function NotFound() {
  return (
    <>
      {/* <Navbar /> */}
      <main className="hp-pd-page hp-pd-not-found">
        <h1>Page Not Found</h1>
        <p style={{ color: '#555', margin: 0 }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="hp-button hp-yellow-red-button hp-button--medium"
        >
          Return to Home Page
        </Link>
      </main>
      {/* <Footer /> */}
    </>
  );
}
