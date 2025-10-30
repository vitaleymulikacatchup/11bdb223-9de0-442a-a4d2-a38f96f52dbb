"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Bell, Bed, ChefHat, Crown, Dumbbell, MessageSquare, Sparkles, Star, Calendar } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Grandview Hotel"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Experience Luxury Redefined"
          description="Indulge in unparalleled comfort and elegance at Grandview Hotel. Where exceptional service meets sophisticated accommodations in the heart of the city."
          tag="5-Star Luxury"
          tagIcon={Star}
          buttons={[
            {
              text: "Book Your Stay",
              href: "contact"
            },
            {
              text: "Explore Rooms",
              href: "product"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/1755288/pexels-photo-1755288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Grandview Hotel luxury exterior"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Grandview"
          description={[
            "For over three decades, Grandview Hotel has been the epitome of luxury hospitality, offering discerning travelers an oasis of sophistication in the bustling city center.",
            "Our commitment to excellence is reflected in every detail, from our meticulously appointed rooms to our world-class amenities and personalized service that anticipates your every need."
          ]}
          buttons={[
            {
              text: "Our Story",
              href: "#story"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardTwo
          title="Exquisite Accommodations"
          description="Choose from our collection of elegantly appointed rooms and suites, each designed to provide the ultimate in comfort and luxury."
          tag="Premium Rooms"
          tagIcon={Bed}
          products={[
            {
              id: "1",
              brand: "Grandview Hotel",
              name: "Deluxe King Suite",
              price: "$299/night",
              rating: 5,
              reviewCount: "1.2k",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Deluxe King Suite interior"
            },
            {
              id: "2",
              brand: "Grandview Hotel",
              name: "Executive Business Room",
              price: "$199/night",
              rating: 5,
              reviewCount: "890",
              imageSrc: "https://images.pexels.com/photos/4060364/pexels-photo-4060364.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Executive Business Room"
            },
            {
              id: "3",
              brand: "Grandview Hotel",
              name: "Presidential Suite",
              price: "$599/night",
              rating: 5,
              reviewCount: "450",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Presidential Suite luxury"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="World-Class Amenities"
          description="Discover an array of premium facilities and services designed to enhance your stay and exceed your expectations."
          tag="Premium Amenities"
          tagIcon={Crown}
          features={[
            {
              title: "Spa & Wellness Center",
              description: "Rejuvenate your body and mind at our award-winning spa featuring therapeutic treatments and state-of-the-art wellness facilities.",
              icon: Sparkles,
              button: {
                text: "Book Treatment",
                href: "contact"
              }
            },
            {
              title: "Fine Dining Restaurant",
              description: "Experience culinary excellence at our signature restaurant, where world-renowned chefs create memorable gastronomic journeys.",
              icon: ChefHat,
              button: {
                text: "View Menu",
                href: "#dining"
              }
            },
            {
              title: "Fitness Center",
              description: "Maintain your wellness routine in our fully equipped fitness center, open 24/7 with personal training services available.",
              icon: Dumbbell,
              button: {
                text: "Learn More",
                href: "#fitness"
              }
            },
            {
              title: "Concierge Services",
              description: "Our dedicated concierge team is available around the clock to assist with reservations, recommendations, and special requests.",
              icon: Bell,
              button: {
                text: "Contact Concierge",
                href: "contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Our Guests Say"
          description="Hear from our valued guests about their exceptional experiences at Grandview Hotel."
          tag="Guest Reviews"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "CEO",
              company: "Global Ventures Inc.",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Mitchell portrait"
            },
            {
              id: "2",
              name: "David Chen",
              role: "Investment Director",
              company: "Capital Partners",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/12885861/pexels-photo-12885861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Chen portrait"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Marketing Executive",
              company: "Innovate Solutions",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emily Rodriguez portrait"
            },
            {
              id: "4",
              name: "Michael Thompson",
              role: "Senior Partner",
              company: "Thompson & Associates",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6894103/pexels-photo-6894103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Thompson portrait"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Reservations"
          title="Ready to Experience Luxury?"
          description="Book your stay at Grandview Hotel and discover why we're the preferred choice for discerning travelers. Our reservations team is standing by to assist you."
          tagIcon={Calendar}
          inputPlaceholder="Enter your email"
          buttonText="Make Reservation"
          termsText="By making a reservation, you agree to our booking terms and conditions. We respect your privacy."
          imageSrc="https://images.pexels.com/photos/189295/pexels-photo-189295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Grandview Hotel elegant lobby"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Hotel",
              items: [
                {
                  label: "Rooms & Suites",
                  href: "product"
                },
                {
                  label: "Amenities",
                  href: "feature"
                },
                {
                  label: "Dining",
                  href: "#dining"
                },
                {
                  label: "Spa & Wellness",
                  href: "#spa"
                }
              ]
            },
            {
              title: "Services",
              items: [
                {
                  label: "Concierge",
                  href: "#concierge"
                },
                {
                  label: "Business Center",
                  href: "#business"
                },
                {
                  label: "Event Spaces",
                  href: "#events"
                },
                {
                  label: "Transportation",
                  href: "#transport"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Reservations",
                  href: "contact"
                },
                {
                  label: "Guest Services",
                  href: "#services"
                },
                {
                  label: "Location",
                  href: "#location"
                },
                {
                  label: "Careers",
                  href: "#careers"
                }
              ]
            }
          ]}
          copyrightText="© 2025 | Grandview Hotel"
        />
      </div>
    </ThemeProvider>
  );
}