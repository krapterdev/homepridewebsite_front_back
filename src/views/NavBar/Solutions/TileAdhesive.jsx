'use client';

import { useState } from 'react';

import './TileAdhesive.css';

const product999 = '/solutions/999.webp';
const product1001 = '/solutions/1001.webp';
const product1002 = '/solutions/1002.webp';
const product1011 = '/solutions/1011.webp';
const product1021 = '/solutions/1021.webp';
const product1031 = '/solutions/1031.webp';

const faqs = [
  {
    question: 'What Is Tile Adhesives Used For?',
    answer:
      'Tile Adhesives Is Used For Fixing Tiles And Stone On Walls And Floors With Strong Bonding And Durability.',
  },
  {
    question: 'Which Is The Best Tile Adhesives?',
    answer:
      'The Best Tile Adhesive Depends On The Type Of Tile, Surface, And Application. Home Pride Offers Different Products For Different Tile Fixing Needs.',
  },
  {
    question: 'Can Tile Adhesive Be Used For Stone Fixing?',
    answer:
      'Yes. Choose A Suitable Tile And Stone Adhesive Based On The Stone Type, Size, And Surface.',
  },
  {
    question: 'Why Is Tile Adhesives Better Than Cement?',
    answer:
      'Tile Adhesive Offers Strong Bonding, Even Application, And Reliable Tile Placement Compared To Traditional Cement Mortar.',
  },
  {
    question: 'Where Can Tile Adhesive Be Used?',
    answer:
      'Tile Adhesive Can Be Used On Walls, Floors, Bathrooms, Kitchens, And Other Suitable Interior Or Exterior Surfaces.',
  },
];

const products = [
  { image: product999, name: '999 Home Pride', alt: 'Home Pride 999 tile adhesive pack' },
  { image: product1001, name: '1001 Home Pride', alt: 'Home Pride 1001 tile adhesive pack' },
  { image: product1002, name: '1002 Home Pride', alt: 'Home Pride 1002 tile adhesive pack' },
  { image: product1011, name: '1011 Home Pride', alt: 'Home Pride 1011 tile adhesive pack' },
  { image: product1021, name: '1021 Home Pride', alt: 'Home Pride 1021 tile adhesive pack' },
  { image: product1031, name: '1031 Home Pride', alt: 'Home Pride 1031 tile adhesive pack' },
];

export default function TileAdhesive() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq((current) => (current === index ? null : index));
  };

  return (
    <section className="solution-tile-adhesive-page">

      {/* Hero Section */}
      <div className="solution-tile-adhesive-hero">
        <h1>Tile Adhesive – Best Tile And Stone Adhesives By Home Pride</h1>
        <h2>Strong Tile Adhesive for Tile and Stone Fixing</h2>

        <p>
          Choosing The Right <strong>Tile Adhesive</strong> Is Essential For Long-Lasting <strong>Tile Fixing</strong> And
          <strong>Stone Fixing</strong>. Whether You Are Working With Ceramic Tiles, Vitrified Tiles, Or Natural Stone, A
          High-Quality Adhesive Ensures Strong Bonding And Durability. Home Pride Adhesive Offers <strong>Best-In-Class Tile
            Adhesive</strong> Solutions Designed For Modern Construction Needs.
        </p>

        <p>
          Our Range Of <strong>Tile Stone Adhesive</strong> Products Provides Excellent Grip And Flexibility. As A Result,
          Tiles Remain Firmly Fixed Without Cracks Or Hollow Spaces. Compared To Traditional Methods, <strong>Tile
            Adhesives</strong> Offer Better Performance And Long-Term Stability.
        </p>
      </div>

      {/* Products Section */}
      <div className="solution-tile-adhesive-products" aria-label="Home Pride tile adhesive products">
        {products.map((product) => (
          <figure className="solution-tile-adhesive-product" key={product.name}>
            <img
              src={typeof product.image === 'string' ? product.image : product.image?.src || ''}
              alt={product.alt}
              width="248"
              height="216"
              loading="lazy"
             decoding="async"/>
            <figcaption>{product.name}</figcaption>
          </figure>
        ))}
      </div>

      {/* Information Section */}
      <div className="solution-tile-adhesive-information">

        <div>
          <h2>Home Pride Tile Adhesives Product Range</h2>

          <p>
            Home Pride Provides A Wide Range Of <strong>Tile Stone Adhesives</strong> Suitable For Different Surfaces And
            Applications:
          </p>

          <ul className="solution-tile-adhesive-product-list">
            <li><strong>999 Home Pride</strong> – Ideal For Basic Tile Fixing On Walls And Floors</li>
            <li><strong>1001 Home Pride</strong> – Reliable Solution For Ceramic And Small Tiles</li>
            <li><strong>1002 Home Pride</strong> – Strong Bonding Adhesive For Vitrified Tiles</li>
            <li><strong>1011 Home Pride</strong> – Advanced Adhesive For Large Tiles And Heavy Surfaces</li>
            <li><strong>1021 Home Pride</strong> – Premium <strong>Ultra Adhesive</strong> For Marble And Natural Stone</li>
          </ul>

          <p>
            Each Product Is Designed To Deliver The <strong>Best Tile Adhesives</strong> Performance With Strong Bonding
            And Easy Application.
          </p>

          <p>
            Our Range Of <strong>Tile Stone Adhesives</strong> Products Provides Excellent Grip And Flexibility. As A
            Result, Tiles Remain Firmly Fixed Without Cracks Or Hollow Spaces. Compared To Traditional Methods, <strong>Tile
              Adhesives</strong> Offer Better Performance And Long-Term Stability.
          </p>
        </div>

        <div>
          <h2>Why Home Pride Tile Adhesive is Better</h2>

          <p>
            Home Pride Offers The <strong>Right Tile Adhesive</strong> For Every Project. Our Products Are Known For High
            Bonding Strength, Smooth Consistency, And Durability. In Addition, They Provide Excellent Coverage And Reduce
            Material Wastage.
          </p>

          <p>
            Using The <strong>Right Tile Adhesive</strong> Improves Tile Alignment And Prevents Tile Damage Over Time. It
            Also Ensures That <strong>Tile And Stone</strong> Surfaces Remain Stable Even In High-Traffic Areas. That Is Why
            Professionals Prefer <strong>Best Adhesives</strong> From Home Pride Over Traditional Cement Methods.
          </p>

          <p>
            Our Range Of <strong>Tile Stone Adhesive</strong> Products Provides Excellent Grip And Flexibility. As A
            Result, Tiles Remain Firmly Fixed Without Cracks Or Hollow Spaces. Compared To Traditional Methods, <strong>Tile
              Adhesives</strong> Offer Better Performance And Long-Term Stability.
          </p>
        </div>

        <div>
          <h2>Tile Adhesive Vs Traditional Methods</h2>

          <p>
            Many People Still Use Cement For <strong>Tile Fixing</strong>, But Modern <strong>Tile Adhesives</strong>
            Solutions Are Far More Effective. They Provide Better Adhesion, Faster Application, And Long-Term Performance.
          </p>

          <p>
            Unlike Cement Mortar, <strong>Tile Stone Adhesive</strong> Spreads Evenly And Supports Proper Tile Placement.
            This Helps Avoid Uneven Surfaces And Improves The Overall Finish. Therefore, Using <strong>Tile
              Adhesives</strong> Is Always A Better Choice For Both Residential And Commercial Projects.
          </p>
        </div>

        <div>
          <h2>Applications Of Tile Stone Adhesive</h2>

          <p>
            Home Pride <strong>Tile Adhesives</strong> Are Suitable For Various Applications:
          </p>

          <ul className="solution-tile-adhesive-application-list">
            <li>Wall And Floor Tile Fixing</li>
            <li>Marble And Granite <strong>Stone Fixing</strong></li>
            <li>Bathroom And Kitchen Tiles</li>
            <li>Interior And Exterior Surfaces</li>
            <li>Tile-On-Tile Applications</li>
          </ul>

          <p>
            With Strong Bonding Properties, Our <strong>Stone Adhesives</strong> Ensure Durability And Long-Lasting
            Performance.
          </p>
        </div>

      </div>

      {/* FAQ Section */}
      <div className="solution-tile-adhesive-faq" aria-label="Frequently asked questions">

        {faqs.map((faq, index) => (
          <div className="solution-tile-adhesive-faq-item" key={faq.question}>
            <h3>
              <button
                type="button"
                className="solution-tile-adhesive-faq-question"
                id={`tile-faq-question-${index}`}
                aria-expanded={activeFaq === index}
                aria-controls={`tile-faq-answer-${index}`}
                onClick={() => toggleFaq(index)}
              >
                {faq.question}
                <span aria-hidden="true">
                  {activeFaq === index ? '−' : '+'}
                </span>
              </button>
            </h3>

            <div
              className={`solution-tile-adhesive-answer ${activeFaq === index ? 'active' : ''
                }`}
              id={`tile-faq-answer-${index}`}
              role="region"
              aria-labelledby={`tile-faq-question-${index}`}
              aria-hidden={activeFaq !== index}
            >
              <div className="solution-tile-adhesive-answer-inner">
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}

      </div>

    </section>
  );
}
