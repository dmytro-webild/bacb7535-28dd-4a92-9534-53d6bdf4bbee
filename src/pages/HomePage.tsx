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
          eyebrow="Author, Anchor & Debater"
          title="AMIT KILANIYA"
          serifTitle="Author, Student & Speaker"
          primaryButton={{
            text: "Explore My Journey",
            href: "#about"
          }}
          secondaryButton={{
            text: "Discover My Books",
            href: "#gallery"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/retro-book_23-2147796054.jpg"
          imageAlt="open antique book under spotlight"
          marquee={[
            "Words that inspire timeless thought",
            "Celebrating nature and heritage"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="AK"
          label="Roots & Vision"
          text="Every word written honors India's deep heritage and natural world."
          serifWords={[
            "heritage"
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="Moments of devotion to literature and heritage."
          statementEmphasis={[
            "literature",
            "heritage"
          ]}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-books-arranged-table_1252-748.jpg",
              imageAlt: "Close-up of books arranged on a table",
              caption: "2023 · Gurukripa sports meet",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/book-with-spells-burning-candle-near_23-2147685533.jpg",
              imageAlt: "Book with spells and burning candle near",
              caption: "2024 · Gurukripa annual speech",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/horizontal-view-fir-branches-cup-black-tea-decoration-accessories-gift-notebooks-dark-background_140725-140691.jpg",
              imageAlt: "Horizontal view of fir branches a cup of black tea decoration accessories and gift next to notebooks on dark background",
              caption: "2024 · Sikar student debate",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/books-arrangement-top-view_23-2148898288.jpg",
              imageAlt: "Books arrangement top view",
              caption: "2025 · Beneath Breath of Earth",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-laptop-notebook-arrangement_23-2149321566.jpg",
              imageAlt: "Top view laptop and notebook arrangement",
              caption: "2025 · ISSO academic meet",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-traditional-golden-indian-saber_8353-9957.jpg",
              imageAlt: "traditional golden indian saber",
              caption: "2025 · NSO science contest",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-stack-library-books_23-2147846044.jpg",
              imageAlt: "Close-up stack of library books",
              caption: "2025 · Matrix High anchoring",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/overhead-view-fern-leaves-camera-spiral-notebook-pen-turquoise-wooden-background_23-2147916238.jpg",
              imageAlt: "An overhead view of fern leaves; camera; spiral notebook and pen on turquoise wooden background",
              caption: "2025 · CJP protest debate",
              orientation: "landscape"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamChamferTiles" data-webild-section-id="TeamChamferTiles-1" data-section="team">
        <TeamChamferTiles
          heavyTitle="FOCUS"
          serifTitle="Areas & Voices"
          description="Stage anchoring, competitive debating, and creative writing initiatives across academic and public forums."
          items={[
            {
              name: "Amit Kilaniya",
              role: "Author & Lead Debater",
              imageSrc: "https://img.b2bpic.net/free-photo/books-close-up-old-wooden-table_93675-129080.jpg",
              imageAlt: "open books on wooden table"
            },
            {
              name: "Molly Hughes",
              role: "Debate Co-Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-young-man-posing-spotlight_23-2151916030.jpg",
              imageAlt: "professional portrait of young man"
            },
            {
              name: "James Webb",
              role: "Stage Host Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-bearded-redhead-hipster-male-dressed-blue-jacket-grey-background_613910-2690.jpg",
              imageAlt: "Portrait of bearded redhead hipster male dressed in a blue jacket over grey background."
            },
            {
              name: "Jessica Carter",
              role: "Literary Circle Chair",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-reading-bible-while-sitting-chair_23-2148822700.jpg",
              imageAlt: "Woman reading the bible while sitting in chair"
            },
            {
              name: "Owen Coleman",
              role: "Student Forum Anchor",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-indian-man-with-bindi-forehead-glasses-wear-gray-suit-posed-outdoor_627829-1809.jpg",
              imageAlt: "Stylish indian man with bindi on forehead and glasses wear on gray suit posed outdoor"
            },
            {
              name: "Imogen Morales",
              role: "Cultural Event Host",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-woman-casual-clothes-with-blonde-dyed-hair-gently-smiling-pleasant-conversation-standing-closed-posture_176420-14952.jpg",
              imageAlt: "Portrait of young woman in casual clothes with blonde dyed hair, gently smiling during pleasant conversation, standing in closed posture"
            },
            {
              name: "Connor Shaw",
              role: "Public Speaking Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-with-beard-round-glasses_273609-6203.jpg",
              imageAlt: "Young man with beard and round glasses"
            },
            {
              name: "Sanaya Choudhary",
              role: "Youth Forum Host",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-confident-woman-studio_23-2148410905.jpg",
              imageAlt: "Front view confident woman in studio"
            }
          ]}
        />
      </div>

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="Creative"
          serifTitle="Process"
          items={[
            {
              title: "Research",
              description: "Explore Indian history, environmental themes, and national heritage."
            },
            {
              title: "Draft",
              description: "Outline key perspectives, structure arguments, and compose manuscripts."
            },
            {
              title: "Refine",
              description: "Polish prose, hone public speaking notes, and perfect debate arguments."
            },
            {
              title: "Present",
              description: "Deliver compelling stage anchoring, published books, and school debates."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Amit Kilaniya"
          heavyTitle="Reflections"
          serifTitle="& Reviews"
          items={[
            {
              quote: "Beneath the Breath of Earth vividly captures nature's beauty and urges us to protect the natural world.",
              name: "Connor Shaw",
              role: "Book Reader",
              imageSrc: "https://img.b2bpic.net/free-photo/curly-haired-man-with-brown-blouse-posing_23-2148892057.jpg",
              imageAlt: "Curly haired man with brown blouse posing"
            },
            {
              quote: "Amit's anchoring at Matrix High School kept the audience completely engaged with clarity and poise.",
              name: "Imogen Morales",
              role: "Event Audience Member",
              imageSrc: "https://img.b2bpic.net/free-photo/young-student-reading-book-carefully-while-sitting_114579-58579.jpg",
              imageAlt: "Young student reading book carefully while sitting"
            },
            {
              quote: "Do good and have good in your life. A simple motto that guides every book, speech, and debate.",
              name: "Amit Kilaniya",
              role: "Author & Debater",
              imageSrc: "https://img.b2bpic.net/free-photo/creative-different-books-arrangement_23-2148851066.jpg",
              imageAlt: "stack of different old books"
            },
            {
              quote: "His speech on Indian national heritage in Sikar was deeply thoughtful and resonated with everyone.",
              name: "Owen Coleman",
              role: "Schoolmate, Sikar",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-bearded-guy-posing-against-white-wall_273609-20597.jpg",
              imageAlt: "handsome bearded guy posing against the white wall"
            },
            {
              quote: "His writing shows genuine depth. I am eager to read Statue of Unity when it releases in 2027!",
              name: "Jessica Carter",
              role: "Literature Student",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-adorable-young-female-with-positive-smile-has-afro-hairstyle-dark-skin-crosses-fingers-as-believes-good-luck-dressed-striped-sweater-isolated-white-wall_273609-15307.jpg",
              imageAlt: "Portrait of adorable young female with positive smile, has Afro hairstyle and dark skin, crosses fingers as believes in good luck, dressed in striped sweater, isolated over white wall"
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Reach Out"
          serifTitle="Get in Touch"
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
        />
      </div>
    </>
  );
}
