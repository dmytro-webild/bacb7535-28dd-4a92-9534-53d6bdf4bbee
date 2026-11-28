import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import BooksSection from "@/components/sections/books/BooksSection";
import PersonalInspirationsSection from "@/components/sections/inspirations/PersonalInspirationsSection";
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

      {/* 1. HERO SECTION: 3D Animated Book on 1st Page */}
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
            href: "#books"
          }}
          showAnimatedBook={true}
          marquee={[
            "Do good and have good in your life",
            "Beneath the Breath of Earth & Statue of Unity"
          ]}
        />
      </div>

      {/* 2. ABOUT SECTION: Author Portrait Image on 2nd Page */}
      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="AK"
          label="About the Author"
          text="Do good and have good in your life."
          serifWords={[
            "good",
            "life"
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1795881276630-loly6tfu.jpg?_wi=2"
          imageAlt="Portrait of author Amit Kilaniya"
          authorName="Amit Kilaniya"
          role="Author · Student · Anchor · Debater"
          bio="Amit Kilaniya is an emerging author, public speaker, anchor, and debater from Sikar, Rajasthan. Passionate about literature, nature, and Indian national heritage, his writing reflects deep reverence for the natural world and national icons like Sardar Vallabhbhai Patel."
          location="Sikar, Rajasthan, India"
        />
      </div>

      {/* 3. DEDICATED BOOKS SECTION */}
      <div id="books" data-webild-section="BooksSection" data-webild-section-id="BooksSection-1" data-section="books">
        <BooksSection
          heavyTitle="DEDICATED"
          serifTitle="Books & Publications"
          description="Explore published literature and upcoming manuscripts by Amit Kilaniya."
        />
      </div>

      {/* 4. SEPARATE PERSONAL INSPIRATIONS SECTION */}
      <div id="inspirations" data-webild-section="PersonalInspirationsSection" data-webild-section-id="PersonalInspirationsSection-1" data-section="inspirations">
        <PersonalInspirationsSection
          heavyTitle="PERSONAL"
          serifTitle="Inspirations & Pillars"
          description="Core inspirations, national heritage, and academic pillars shaping Amit Kilaniya's journey."
        />
      </div>

      {/* 5. CREATIVE JOURNEY PROCESS */}
      <div id="process" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process">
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

      {/* 6. TESTIMONIALS / REVIEWS: Only Sanaya Choudhary & Armaan Kansana with NO pictures */}
      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="AK"
          heavyTitle="READER & STUDENT"
          serifTitle="Reviews & Reflections"
          items={[
            {
              quote: "Beneath the Breath of Earth vividly captures nature's beauty and urges us to protect the natural world. Amit's writing is authentic and deeply moving.",
              name: "Sanaya Choudhary",
              role: "Literature Student"
            },
            {
              quote: "Amit's dedication to Indian national heritage and Sardar Vallabhbhai Patel's legacy shines through his oratorical speeches and upcoming book Statue of Unity.",
              name: "Armaan Kansana",
              role: "Literature Student"
            }
          ]}
        />
      </div>

      {/* 7. CONTACT SECTION */}
      <div id="contact" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact">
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
