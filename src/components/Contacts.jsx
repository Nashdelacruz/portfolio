import { useState } from "react";

let isRendered = false;

function ContactList() {
  const CONTACTS = [
    { website: "GitHub", link: "https://github.com/Nashdelacruz" },
    {
      website: "X",
      link: "https://x.com/NashDelacruzYT",
    },
    {
      website: "LinkedIn",
      link: "https://linkedin.com/in/nash-dela-cruz-875618449",
    },
    {
      website: "Facebook",
      link: "https://www.facebook.com/jane.baccay.169",
    },
    {
      website: "Email",
      link: "mailto:nashalexanderdelacruz@gmail.com",
    },
  ];

  return (
    <ul>
      {CONTACTS.map((contact, index) => (
        <li key={index}>
          <button
            onClick={() => {
              // Anti-scraping measure: Confirm before opening mailto links
              if (contact.link.startsWith("mailto:")) {
                let confirmation = confirm(
                  "Click OK to send an email.\nThis is a security measure to prevent scraping.",
                );
                if (confirmation) {
                  window.location.href = contact.link;
                }
              } else {
                window.open(contact.link, "_blank");
              }
            }}
            className="glassmorphism_button"
          >
            {contact.website}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Contacts() {
  if (localStorage.getItem("totalVisits") == null) {
    localStorage.setItem("totalVisits", 0);
  }

  let visitStats = localStorage.getItem("totalVisits");
  const [totalVisit, setTotalVisit] = useState(visitStats);

  if (!isRendered) {
    isRendered = true;
    localStorage.setItem("totalVisits", parseInt(visitStats) + 1);
    setTotalVisit(parseInt(visitStats) + 1);
  }

  return (
    <section className="contact normal" id="contact">
      <div className="contact__container">
        <div className="contact__title">
          <h1>Touch with us!</h1>
        </div>
        <div className="contact__content">
          <p>
            Have your questions and want to connect? While I'm not taking on
            clients right now since I'm busy on mastering MERN stack, feel free
            to reach out via my X or Facebook profile!
          </p>
        </div>
        <div className="contact__links">
          <ContactList />
        </div>
        {/* <div className="contact__time">
          <p className="label centered bold">Philippine Standard Time (PHT)</p>
          <p id={clock} className="centered">
            Thursday, January 01, 1970 at 12:00:00 AM
          </p>
        </div> */}
        <p className="centered">
          You have visited my portfolio{" "}
          {totalVisit === 1 ? (
            <strong>for the first time!</strong>
          ) : (
            <strong>{totalVisit} times!</strong>
          )}
        </p>
      </div>
    </section>
  );
}
