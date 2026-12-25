
import React from "react";
import "./ManufacturingDetails.css";

const data = {
  pageTitle: "Product Information",

  marketer: {
    name: "ROUTINE LABZ",
    logo: "",
    tagline: "SPORTS NUTRITION  •  PERFORMANCE",

    description: [
      "Routine Labz is a sports nutrition brand focused on supporting active lifestyles with thoughtfully developed nutrition products.",
      "Our products are created with a focus on quality, consistency and the needs of people who make fitness part of their routine.",
      "We are committed to clear product information and a customer-first experience."
    ],

    contacts: [
      {
        label: "Website",
        value: "routinelabz.com",
        href: "https://routinelabz.com",
        icon: "globe",
        external: true,
      },
      {
        label: "Email",
        value: "routinelabzinfo@gmail.com",
        href: "mailto:routinelabzinfo@gmail.com",
        icon: "mail",
      },
      {
        label: "Phone",
        value: "+91 97727 33319",
        href: "tel:+919772733319",
        icon: "phone",
      },
      {
        label: "Instagram",
        value: "",
        href: "",
        icon: "instagram",
        external: true,
      },
    ],
  },

  manufacturer: {
    name: "Poshan Nutraceuticals LLP",

    description: [
      "Poshan Nutraceuticals LLP is the manufacturing partner for the products presented on this page.",
      "The manufacturing facility produces nutrition and wellness products with a focus on quality and consistency."
    ],

    details: [
      {
        label: "Address",
        value: "INDUSTRIAL AREA SITAPURA , JAIPUR , RAJASTHAN , 302022",
        icon: "pin",
      },
      {
        label: "E-mail",
        value: "poshanneutraceutical@gmail.com",
        icon: "mail",
      },
      {
        label: "FSSAI License",
        value: "12226999000836",
        icon: "shield",
      },
    ],

    certificationImage: "",
  },
};

function LineIcon({ name, className = "" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    building: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1.5" />
        <path d="M9 21v-4h6v4M8 7h2m4 0h2M8 11h2m4 0h2M8 14h2m4 0h2" />
      </>
    ),

    factory: (
      <>
        <path d="M3 21V9l6 3V8l6 4V5l6 3v13H3Z" />
        <path d="M7 17h2m3 0h2m3 0h2M7 21v-4m5 4v-4m5 4v-4" />
      </>
    ),

    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </>
    ),

    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),

    phone: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.14 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
      </>
    ),

    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),

    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),

    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return <svg {...common}>{paths[name] || paths.building}</svg>;
}

function SectionLabel({ children }) {
  return <p className="rl-section-label">{children}</p>;
}

function ContactRow({ item }) {
  if (!item.value) return null;

  const content = (
    <>
      <span className="rl-round-icon">
        <LineIcon name={item.icon} />
      </span>

      <span className="rl-contact-copy">
        {item.label && (
          <span className="rl-contact-label">{item.label}</span>
        )}

        <span className="rl-contact-value">{item.value}</span>
      </span>
    </>
  );

  return item.href ? (
    <a
      className="rl-contact-row"
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
    >
      {content}
    </a>
  ) : (
    <div className="rl-contact-row">{content}</div>
  );
}

function DetailRow({ item }) {
  return (
    <div className="rl-detail-row">
      <span className="rl-round-icon">
        <LineIcon name={item.icon || "pin"} />
      </span>

      <span className="rl-detail-copy">
        <strong>{item.label}</strong>
        <span>{item.value || "Add details here"}</span>
      </span>
    </div>
  );
}

export default function ManufacturingDetails() {
  const marketer = data.marketer;
  const manufacturer = data.manufacturer;

  return (
    <main className="rl-manufacturing-page">
      <div className="rl-page-shell">

        {/* PAGE HEADER */}
        <header className="rl-page-header">
          <p className="rl-eyebrow">ROUTINE LABZ</p>
          <h1>{data.pageTitle}</h1>
        </header>

        {/* MARKETED BY */}
        <section
          className="rl-info-card"
          aria-labelledby="rl-marketed-heading"
        >
          <div className="rl-large-icon">
            <LineIcon name="building" />
          </div>

          <SectionLabel>Marketed by</SectionLabel>

          {marketer.logo ? (
            <img
              className="rl-brand-image"
              src={marketer.logo}
              alt={`${marketer.name} logo`}
            />
          ) : (
            <div className="rl-wordmark" id="rl-marketed-heading">
              {marketer.name}
            </div>
          )}

          <span className="rl-red-rule" />

          <div className="rl-tagline">
            {marketer.tagline}
          </div>

          <div className="rl-description">
            {marketer.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {marketer.contacts.some((item) => item.value) && (
            <div className="rl-subsection">
              <SectionLabel>Contact details</SectionLabel>

              <div className="rl-contact-list">
                {marketer.contacts.map((item) => (
                  <ContactRow key={item.label} item={item} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* MANUFACTURED BY */}
        <section
          className="rl-info-card rl-manufacturer-card"
          aria-labelledby="rl-manufacturer-heading"
        >
          <div className="rl-large-icon">
            <LineIcon name="factory" />
          </div>

          <SectionLabel>Manufactured by</SectionLabel>

          <h2
            className="rl-manufacturer-name"
            id="rl-manufacturer-heading"
          >
            {manufacturer.name}
          </h2>

          <span className="rl-red-rule" />

          <div className="rl-description">
            {manufacturer.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* MANUFACTURING DETAILS */}
          <div className="rl-subsection rl-manufacturing-details">
            <SectionLabel>Manufacturing details</SectionLabel>

            <div className="rl-detail-list">
              {manufacturer.details.map((item) => (
                <DetailRow key={item.label} item={item} />
              ))}
            </div>
          </div>


{/* CERTIFICATION */}
<div className="rl-subsection rl-certification-section">
  <SectionLabel>Certification</SectionLabel>

  <img
    className="rl-certification-image"
    src="/public/certificates.jpeg"
    alt="Poshan Nutraceuticals LLP Certification"
    loading="lazy"
  />
</div>

        </section>

        <footer className="rl-page-footer">
          Product information · {marketer.name}
        </footer>

      </div>
    </main>
  );
}
