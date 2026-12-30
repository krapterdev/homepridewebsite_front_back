import React from "react";
import "./OurClients.css";
const NBCCImg = "/clients/NBCC.webp";
const IITImg = "/clients/IIT.webp";
const FirozImg = "/clients/Firoz-Shah-Kotla.webp";
const GAILImg = "/clients/Gail.webp";
const BhaiImg = "/clients/Bhai-Veer-Singh-Sadan.webp";
const DMImg = "/clients/Delhi-Metro.webp";

const imgSrc = (img) => (typeof img === "string" ? img : img?.src || "");

const defaultClients = [
  { id: "c1", name: "NBCC", image: NBCCImg, alt: "NBCC" },
  { id: "c2", name: "IIT Delhi", image: IITImg, alt: "IIT Delhi" },
  { id: "c3", name: "Firoz Shah Kotla Stadium", image: FirozImg, alt: "Firoz Shah Kotla Stadium" },
  { id: "c4", name: "GAIL", image: GAILImg, alt: "GAIL" },
  { id: "c5", name: "Bhai Veer Singh Sadan", image: BhaiImg, alt: "Bhai Veer Singh Sadan" },
  { id: "c6", name: "Delhi Metro", image: DMImg, alt: "Delhi Metro" },
];

const OurClients = ({ clients }) => {
  const list = Array.isArray(clients) && clients.length > 0 ? clients : defaultClients;

  return (
    <>
      {/* start our clients section */}
      <section className="hp-clients-section">
        <p className="hp-section-label">OUR CLIENTS</p>
        <h2 className="hp-section-title">Our Top Branded Clients</h2>
        <div className="hp-title-line"></div>
        <div className="hp-clients-grid">
          {list.map((client) => (
            <div className="hp-client-card" key={client.id || client.name}>
              <img
                src={imgSrc(client.image)}
                alt={client.alt || client.name}
                width="200"
                height="120"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </section>
      {/* end our clients section */}
    </>
  );
};

export default OurClients;
