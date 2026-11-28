import { Outlet } from "react-router-dom";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="grain">
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Amit"
          titleSerif="Kilaniya."
          imageSrc="https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=1"
          imageAlt="Portrait of author and debater Amit Kilaniya"
          pagesTitle="16 year old Author and Enthusiast,  "
          pages={[
            {
              label: "",
              href: "#hero"
            },
            {
              label: "",
              href: "#about"
            },
            {
              label: "",
              href: "#philosophy"
            },
            {
              label: "",
              href: "#books"
            },
            {
              label: "",
              href: "#inspirations"
            },
            {
              label: "",
              href: "#testimonial"
            }
          ]}
          socialsTitle=""
          socials={[
            {
              label: "",
              href: "mailto:choudharysanaya1818@gmail.com"
            },
            {
              label: "",
              href: "tel:+917726097511"
            },
            {
              label: "",
              href: "https://www.bookalooza.com/details/beneath-the-breath-of-earth"
            },
            {
              label: "",
              href: "#about"
            }
          ]}
          buttonText="Buy Book on Bookalooza"
          buttonHref="https://www.bookalooza.com/details/beneath-the-breath-of-earth"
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
