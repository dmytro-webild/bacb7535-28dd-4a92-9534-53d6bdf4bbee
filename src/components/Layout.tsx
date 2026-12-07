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
          titleHeavy="SST MY LIFE"
          titleSerif="Amit Kilaniya."
          imageSrc="https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg"
          imageAlt="Portrait of author and debater Amit Kilaniya"
          pagesTitle="Learning • Leadership • Purpose"
          pages={[
            {
              label: "About Profile",
              href: "#about"
            },
            {
              label: "Academic Journey",
              href: "#journey"
            },
            {
              label: "Sports & Athletics",
              href: "#sports"
            },
            {
              label: "Achievement Certificates",
              href: "#certificates"
            },
            {
              label: "Visual Lens Highlights",
              href: "#highlights"
            },
            {
              label: "Teachers & Inspirations",
              href: "#inspirations"
            },
            {
              label: "Brother Chaitanya Jaat",
              href: "#brother"
            },
            {
              label: "Books & Publications",
              href: "#books"
            },
            {
              label: "Tuition Availability",
              href: "#tuition"
            },
            {
              label: "Speaking & Inquiries",
              href: "#contact"
            }
          ]}
          socialsTitle="Closing Tagline"
          socials={[
            {
              label: "Learning with purpose",
              href: "#about"
            },
            {
              label: "Leading with kindness",
              href: "#journey"
            },
            {
              label: "Writing with heart",
              href: "#books"
            }
          ]}
          buttonText="Buy Book on Bookalooza"
          buttonHref="https://www.bookalooza.com/details/beneath-the-breath-of-earth"
          legal={[
            {
              label: "Class 11 Arts & Humanities",
              href: "#about"
            },
            {
              label: "Matrix High School",
              href: "#about"
            }
          ]}
        />
      </footer>
    </div>
  );
}
