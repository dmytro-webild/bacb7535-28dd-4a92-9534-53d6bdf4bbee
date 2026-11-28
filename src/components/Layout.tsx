import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="Amit Kilaniya"
          navItems={[
            {
              name: "Home",
              href: "#hero"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Books",
              href: "#books"
            },
            {
              name: "Inspirations",
              href: "#inspirations"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Send Enquiry",
            href: "#contact"
          }}
          contact={[
            {
              label: "choudharysanaya1818@gmail.com",
              href: "mailto:choudharysanaya1818@gmail.com"
            },
            {
              label: "+91 77260 97511",
              href: "tel:+917726097511"
            },
            {
              label: "Sikar, Rajasthan, India",
              href: "#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Amit"
          titleSerif="Kilaniya."
          imageSrc="https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=1"
          imageAlt="Portrait of author and debater Amit Kilaniya"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Home",
              href: "#hero"
            },
            {
              label: "About",
              href: "#about"
            },
            {
              label: "Books",
              href: "#books"
            },
            {
              label: "Inspirations",
              href: "#inspirations"
            },
            {
              label: "Reviews",
              href: "#testimonial"
            },
            {
              label: "Contact",
              href: "#contact"
            }
          ]}
          socialsTitle="Connect"
          socials={[
            {
              label: "Email",
              href: "mailto:choudharysanaya1818@gmail.com"
            },
            {
              label: "Phone",
              href: "tel:+917726097511"
            },
            {
              label: "Bookalooza",
              href: "https://www.bookalooza.com/details/beneath-the-breath-of-earth"
            },
            {
              label: "Sikar, Rajasthan",
              href: "#about"
            }
          ]}
          buttonText="Direct enquiries"
          buttonHref="#contact-form-portrait"
          legal={[
            {
              label: "Privacy Policy",
              href: "#"
            },
            {
              label: "Terms of Use",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
