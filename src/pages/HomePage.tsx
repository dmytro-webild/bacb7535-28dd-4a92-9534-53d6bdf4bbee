import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import SportsAchievementsSection from "@/components/sections/sports/SportsAchievementsSection";
import CertificatesPublicationSection from "@/components/sections/certificates/CertificatesPublicationSection";
import ExpandingPhotoPanelsSection from "@/components/sections/gallery/ExpandingPhotoPanelsSection";
import PersonalInspirationsSection from "@/components/sections/inspirations/PersonalInspirationsSection";
import BrotherChaitanyaSection from "@/components/sections/about/BrotherChaitanyaSection";
import BooksSection from "@/components/sections/books/BooksSection";
import LifePhilosophySection from "@/components/sections/about/LifePhilosophySection";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import TuitionAvailabilitySection from "@/components/sections/tuition/TuitionAvailabilitySection";
import GetInTouchSection from "@/components/sections/contact/GetInTouchSection";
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
          eyebrow="SST MY LIFE · AMIT KILANIYA ( Pen name - Naksh Kilaniya)"
          title="AMIT KILANIYA"
          serifTitle="A Journey of Learning • Leadership • Purpose"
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
            "Learning with purpose. Leading with kindness. Writing with heart."
          ]}
        />
      </div>

      {/* 2. ABOUT SECTION: Author Portrait Image & Profile on 2nd Page */}
      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="AK"
          label="Personal Student Profile"
          text="Do good and have good in your life."
          serifWords={[
            "good",
            "life"
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3KTlJZpO6nhUAMvwJsYhqfnylYn/uploaded-1796059562658-fnypo3dy.jpg?_wi=4"
          imageAlt="Portrait of author Amit Kilaniya"
          authorName="Amit Kilaniya"
          role=""
          bio='"This is my story of learning from teachers, growing through leadership, and doing good wherever life takes me."'
          location="Sikar, Rajasthan, India"
        />
      </div>

      {/* 3. ACADEMIC & LEADERSHIP JOURNEY */}
      <div id="journey" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="journey">
        <ProcessTwoVoiceSteps
          title="Academic"
          serifTitle="Journey & Leadership"
          description="From foundational learning at Gurukripa Public School to humanities leadership at Matrix High School."
          items={[
            {
              title: "Gurukripa Public School",
              description: "Baori, near Reengus — where interest in Social Science, sports, and writing grew into a lifelong passion."
            },
            {
              title: "Matrix High School",
              description: "Currently studying in Class 11, Arts & Humanities — a new stage for learning, leadership, and pursuing goals."
            },
            {
              title: "Leadership: Class Monitor",
              description: "Served as Class Monitor in Classes 8, 9, and 10 — developing leadership, discipline, responsibility, and teamwork."
            },
            {
              title: "Academic Focus: SST",
              description: "Deeply passionate Social Science (SST) enthusiast, debater, and public speaker."
            }
          ]}
        />
      </div>

      {/* 4. SPORTS AND ACHIEVEMENTS SECTION */}
      <div id="sports" data-webild-section="SportsAchievementsSection" data-webild-section-id="SportsAchievementsSection-1" data-section="sports">
        <SportsAchievementsSection
          heavyTitle="SPORTS &"
          serifTitle="Achievements"
          description="Sports have taught me effort, discipline, resilience, and the true value of being part of a team."
        />
      </div>

      {/* 4B. DEDICATED ACHIEVEMENT CERTIFICATES & MEDALS PHOTOGRAPH SECTION */}
      <div id="certificates" data-webild-section="CertificatesPublicationSection" data-webild-section-id="CertificatesPublicationSection-1" data-section="certificates">
        <CertificatesPublicationSection
          heavyTitle="ACHIEVEMENT MEDALS &"
          serifTitle="Original Certificates"
          description="An elegant gallery dedicated to original photographs of sports medals, state IT certificates, and leadership honors."
        />
      </div>

      {/* 4C. INTERACTIVE EXPANDING PHOTO PANELS GALLERY SECTION */}
      <div id="highlights" data-webild-section="ExpandingPhotoPanelsSection" data-webild-section-id="ExpandingPhotoPanelsSection-1" data-section="highlights">
        <ExpandingPhotoPanelsSection
          heavyTitle="JOURNEY & HIGHLIGHTS"
          serifTitle="Expanding Photo Panels"
          description="Photos shown as tall interactive panels that open wide when visitors click them, showcasing key moments of Amit Kilaniya's life and achievements."
        />
      </div>

      {/* 5. TEACHERS AND PEOPLE WHO INSPIRE ME */}
      <div id="inspirations" data-webild-section="PersonalInspirationsSection" data-webild-section-id="PersonalInspirationsSection-1" data-section="inspirations">
        <PersonalInspirationsSection
          heavyTitle="TEACHERS &"
          serifTitle="People Who Inspire Me"
          description="Guiding mentors, inspirational teachers, spiritual thinkers, and admired writers shaping Amit Kilaniya's intellect."
        />
      </div>

      {/* 5B. CHAITANYA JAAT - BROTHERHOOD SECTION */}
      <div id="brother" data-webild-section="BrotherChaitanyaSection" data-webild-section-id="BrotherChaitanyaSection-1" data-section="brother">
        <BrotherChaitanyaSection
          heavyTitle="BROTHER &"
          serifTitle="Cherished Bond"
          badge="Brotherhood & Support"
          name="Chaitanya Jaat"
          relationship="Considered a Brother by Amit Kilaniya"
        />
      </div>

      {/* 6. DEDICATED BOOKS SECTION */}
      <div id="books" data-webild-section="BooksSection" data-webild-section-id="BooksSection-1" data-section="books">
        <BooksSection
          heavyTitle="DEDICATED"
          serifTitle="Books & Publications"
          description="Literary works by Amit Kilaniya ( Pen name - Naksh Kilaniya) celebrating environmental conservation and national pride."
        />
      </div>

      {/* 7. ANIMATED LIFE PHILOSOPHY DISPLAY */}
      <div id="philosophy" data-webild-section="LifePhilosophySection" data-webild-section-id="LifePhilosophySection-1" data-section="philosophy">
        <LifePhilosophySection
          heavyTitle="LIFE"
          serifTitle="Philosophy & Motto"
          motto="Do good and have good in your life"
          description="The guiding ethical principle anchoring Amit Kilaniya's literature, public speaking, stage anchoring, and academic pursuits."
        />
      </div>

      {/* 8. TESTIMONIALS / REVIEWS: Only Sanaya Choudhary & Armaan Kansana with NO pictures */}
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

      {/* 8B. TUITION AVAILABILITY SECTION: LEARNING BEYOND THE CLASSROOM */}
      <div id="tuition" data-webild-section="TuitionAvailabilitySection" data-webild-section-id="TuitionAvailabilitySection-1" data-section="tuition">
        <TuitionAvailabilitySection
          heavyTitle="LEARNING BEYOND THE CLASSROOM"
          serifTitle="Academic Guidance & Personalised Learning"
          subtitle="Explore opportunities for academic guidance and personalised learning."
          initialStatus="open"
          contactNumber="+91 77260 97511"
        />
      </div>

      {/* 9. GET IN TOUCH & SPEAKING INQUIRIES SECTION */}
      <div id="contact" data-webild-section="GetInTouchSection" data-webild-section-id="GetInTouchSection-1" data-section="contact">
        <GetInTouchSection
          heavyTitle="GET IN TOUCH &"
          serifTitle="Speaking Inquiries"
          description="Whether you are a reader, educator, student, or fellow collaborator, feel free to reach out for speaking engagements, literary discussions, or academic inquiries."
        />
      </div>
    </>
  );
}
