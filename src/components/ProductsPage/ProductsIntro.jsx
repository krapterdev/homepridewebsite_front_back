import React from "react";
import "./ProductsIntro.css";

// Content follows the Tile Adhesive introduction in the supplied reference.
const contentSections = [
  {
    heading: "High-Performance Tiles Adhesive for Modern Construction",
    paragraphs: [
      "Today, Professionals Prefer Tiles Adhesive Over Traditional Cement Methods Because It Delivers Better Grip And Cleaner Application. Moreover, It Reduces Material Thickness And Ensures Uniform Tile Placement. Home Pride Tile Adhesive Is Specially Formulated To Provide Strong Adhesion On Concrete Surfaces, Plastered Walls, And Tile-On-Tile Applications.",
      "Additionally, It Supports Ceramic Tiles, Vitrified Tiles, And Large Format Tiles Without Cracking Or Debonding. This Makes It A Dependable Choice For Both Small And Large Projects.",
    ],
  },
  {
    heading: "Why Home Pride Tile Adhesive is a Trusted Choice",
    paragraphs: [
      "Home Pride Tile Adhesive Is Developed Using High-Quality Raw Materials And Modern Manufacturing Processes. As A Result, It Offers Superior Bonding Strength And Long-Term Durability. It Also Provides Smooth Consistency, Which Helps Installers Work Faster And More Accurately.",
      "Furthermore, It Has Excellent Resistance To Moisture And Temperature Changes. Therefore, It Performs Well In Kitchens, Bathrooms, And Balconies Where Strong Adhesion Is Required. Builders And Contractors Prefer Home Pride Tiles Adhesive Because It Ensures Stable Fixing And Reduces Maintenance Issues.",
    ],
  },
  {
    heading: "Suitable for Walls, Floors, and Wet Areas",
    paragraphs: [
      "Different Surfaces Require Different Bonding Strength. However, A Premium Tiles Adhesive Like Home Pride Adapts Easily To Multiple Surfaces. It Works Efficiently On Interior Walls, Exterior Walls, Floors, And Wet Areas. In Addition, It Minimizes Hollow Spaces Beneath Tiles And Improves Structural Stability.",
      "Because Of Its High Flexibility And Grip, It Prevents Tile Slipping During Installation. This Feature Is Especially Useful For Vertical Tile Applications And Heavy Tiles.",
    ],
  },
  {
    heading: "Easy Application and Better Coverage",
    paragraphs: [
      "Another Major Advantage Of Using Tile Adhesive Is Its Ease Of Application. It Mixes Smoothly With Water And Spreads Evenly Using A Notched Trowel. Consequently, It Saves Time And Reduces Labor Effort During Installation.",
      "Home Pride Tile Adhesive Also Offers Better Coverage Compared To Traditional Cement Mortar. Hence, Users Get Cost Efficiency Along With High Performance. Its Strong Bonding Formula Ensures Tiles Remain Firmly Fixed For Years Without Damage.",
    ],
  },
  {
    heading: "Cost-Effective and Long-Lasting Solution",
    paragraphs: [
      "Investing In A Quality Tiles Adhesive Helps Reduce Repair And Replacement Costs In The Long Run. Home Pride Tiles Adhesive Provides Consistent Strength And Durability Even Under Heavy Usage. Moreover, It Enhances The Finish And Overall Appearance Of Tiled Surfaces.",
      "Whether For Residential Renovation Or Commercial Construction, Choosing The Right Adhesive Improves Tile Life And Installation Quality. Therefore, Professionals And Homeowners Rely On Home Pride Tile Adhesive For Reliable And Long-Lasting Results.",
    ],
  },
];

export default function ProductsIntro() {
  return (
    <section className="hp-products-intro" aria-labelledby="hp-products-intro-heading">
      <div className="hp-products-intro__container">
        <h1 id="hp-products-intro-heading">
          Tile Adhesive – Strong &amp; Reliable Bonding Solutions By Home Pride
        </h1>

        <p>
          Choosing The Right Tile Adhesive Is Essential For Long-Lasting Tile Installation.
          A High-Quality Adhesive Improves Bonding Strength, Prevents Tile Shifting, And
          Increases The Overall Life Of Tiles. At Home Pride, We Offer Advanced Solutions
          Designed For Modern Construction Needs. Our Range Is Suitable For Walls, Floors,
          And Different Tile Types, Making Installation Easier And More Durable.
        </p>

        {contentSections.map(({ heading, paragraphs }) => (
          <div className="hp-products-intro__section" key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
