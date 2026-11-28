import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import TeamChamferTiles from "@/components/sections/team/TeamChamferTiles";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Amit Kilaniya"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="Author · Student · Anchor · Debater"
          title="AMIT KILANIYA"
          serifTitle="Student, Writer & Public Speaker from Sikar, Rajasthan"
          primaryButton={{
            text: "Explore My Journey",
            href: "#about"
          }}
          secondaryButton={{
            text: "Discover My Books",
            href: "#gallery"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=2"
          imageAlt="Portrait of Amit Kilaniya"
          marquee={[
            "Do good and have good in your life",
            "Beneath the Breath of Earth & Statue of Unity"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="AK"
          label="Roots & Life Philosophy"
          text="Do good and have good in your life. Every speech, debate, and book honors India's deep heritage and nature."
          serifWords={[
            "good",
            "heritage",
            "nature"
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="Literary works, stage anchoring, and milestone debates from Sikar to global forums."
          statementEmphasis={[
            "Literary",
            "anchoring",
            "debates"
          ]}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/books-arrangement-top-view_23-2148898288.jpg",
              imageAlt: "Beneath the Breath of Earth book cover",
              caption: "2025 · Beneath the Breath of Earth (Published on Bookalooza)",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-traditional-golden-indian-saber_8353-9957.jpg?_wi=1",
              imageAlt: "Statue of Unity tribute book cover",
              caption: "Coming 2027 · Statue of Unity (Tribute to Sardar Vallabhbhai Patel)",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-stack-library-books_23-2147846044.jpg",
              imageAlt: "Matrix High School anchoring",
              caption: "Matrix High School, Sikar · Stage Anchoring & Debates",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-books-arranged-table_1252-748.jpg?_wi=1",
              imageAlt: "Gurukripa Public School",
              caption: "Gurukripa Public School, Baori · Academic & Oratory Foundations",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/overhead-view-fern-leaves-camera-spiral-notebook-pen-turquoise-wooden-background_23-2147916238.jpg?_wi=1",
              imageAlt: "Nature and Heritage Essays",
              caption: "Sikar, Rajasthan · Literature & Environmental Writings",
              orientation: "portrait"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamChamferTiles" data-webild-section-id="TeamChamferTiles-1" data-section="team">
        <TeamChamferTiles
          heavyTitle="PERSONAL"
          serifTitle="Inspirations & Pillars"
          description="Core inspirations, literature student reviewers, and academic pillars shaping Amit Kilaniya's journey."
          items={[
            {
              name: "Amit Kilaniya",
              role: "Author, Anchor & Debater",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=3",
              imageAlt: "Portrait of Amit Kilaniya"
            },
            {
              name: "Sanaya Choudhary",
              role: "Literature Student & Reviewer",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-confident-woman-studio_23-2148410905.jpg?_wi=1",
              imageAlt: "Sanaya Choudhary literature student"
            },
            {
              name: "Armaan Kansana",
              role: "Literature Student & Reviewer",
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-with-beard-round-glasses_273609-6203.jpg?_wi=1",
              imageAlt: "Armaan Kansana literature student"
            },
            {
              name: "Sardar Vallabhbhai Patel",
              role: "Inspiration for 'Statue of Unity'",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-traditional-golden-indian-saber_8353-9957.jpg?_wi=2",
              imageAlt: "Indian National Heritage inspiration"
            },
            {
              name: "Nature & Environment",
              role: "Inspiration for 'Beneath Breath of Earth'",
              imageSrc: "https://img.b2bpic.net/free-photo/overhead-view-fern-leaves-camera-spiral-notebook-pen-turquoise-wooden-background_23-2147916238.jpg?_wi=2",
              imageAlt: "Nature inspiration"
            },
            {
              name: "Matrix High School",
              role: "Present School · Sikar",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-laptop-notebook-arrangement_23-2149321566.jpg",
              imageAlt: "Matrix High School Sikar"
            },
            {
              name: "Gurukripa Public School",
              role: "Baori, near Reengus, Sikar",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-books-arranged-table_1252-748.jpg?_wi=2",
              imageAlt: "Gurukripa Public School"
            }
          ]}
        />
      </div>

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="Creative"
          serifTitle="Journey"
          description="From reflections in Sikar to published books, stage anchoring, and competitive debates."
          items={[
            {
              title: "Inspiration",
              description: "Rooted in nature, Indian national heritage, and the visionary life of Sardar Vallabhbhai Patel."
            },
            {
              title: "Composition",
              description: "Writing evocative manuscripts including 'Beneath the Breath of Earth' and preparing 'Statue of Unity'."
            },
            {
              title: "Oratory",
              description: "Delivering stage anchoring and debate presentations at Matrix High School and Gurukripa Public School."
            },
            {
              title: "Publishing",
              description: "Sharing published literature on Bookalooza and connecting with literature students and readers."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Amit Kilaniya"
          heavyTitle="REVIEWS"
          serifTitle="& Reflections"
          items={[
            {
              quote: "Beneath the Breath of Earth vividly captures nature's beauty and urges us to protect the natural world. Amit's writing is authentic and deeply moving.",
              name: "Sanaya Choudhary",
              role: "Literature Student",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-confident-woman-studio_23-2148410905.jpg?_wi=2",
              imageAlt: "Sanaya Choudhary portrait"
            },
            {
              quote: "Amit's dedication to Indian national heritage and Sardar Vallabhbhai Patel's legacy shines through his oratorical speeches and upcoming book Statue of Unity.",
              name: "Armaan Kansana",
              role: "Literature Student",
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-with-beard-round-glasses_273609-6203.jpg?_wi=2",
              imageAlt: "Armaan Kansana portrait"
            },
            {
              quote: "Do good and have good in your life. A simple motto that guides every book, speech, and debate.",
              name: "Amit Kilaniya",
              role: "Author & Debater",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=4",
              imageAlt: "Amit Kilaniya portrait"
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="REACH OUT"
          serifTitle="To Amit Kilaniya"
          description="Get in touch for stage anchoring, debate invitations, literary discussions, or book enquiries."
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true
            },
            {
              name: "subject",
              label: "Subject",
              type: "text",
              required: true
            },
            {
              name: "message",
              label: "Your Message",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Message"
          successText="Thank you. Your message has been sent successfully."
          imageSrc="https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=5"
          imageAlt="Portrait of Amit Kilaniya"
          name="Amit Kilaniya"
          role="Author, Student, Anchor & Debater"
        />
      </div>
    </>
  );
}
