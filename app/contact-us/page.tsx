import BlocksSection from '@/components/ui/blocks-section';
import AdmissionsCta from '@/components/admissions-cta';
import PageShell from '@/components/page-shell';
import ContactEnquiry from '@/components/contact-enquiry';
import ContactFaq from '@/components/contact-faq';
import { ArrowUpRight, MessageCircle, MapPin, Phone } from 'lucide-react';
export const metadata={title:'Contact Us | Madras Engineering College'};
export default function ContactPage(){return <><PageShell>

<h1 className="sr-only">Contact Madras Engineering College</h1>
<ContactFaq />
<section className="page-wrap contact-connect" id="get-in-touch" aria-labelledby="connect-heading">
  <header className="connect-heading">
    <span className="connect-kicker">A conversation starts here</span>
    <h2 id="connect-heading">Your next chapter.<br /><span>Let’s talk.</span></h2>
    <p>Questions about a program, admissions or life at MEC?<br className="hidden sm:block" /> We’re here to help you take the next step.</p>
  </header>
  <div className="connect-grid">
    <div className="connect-options">
      <div className="connect-options-intro"><span className="tag">Connect your way</span><h2>A question. An idea.<br />A place to start.</h2><p>Choose what works for you, or prepare an enquiry using the form.</p></div>
      <a className="connect-option" href="https://wa.me/917002080020" target="_blank" rel="noreferrer"><span className="connect-icon"><MessageCircle aria-hidden="true" /></span><span><strong>Chat on WhatsApp</strong><span>Ask a question. Start a conversation.</span></span><ArrowUpRight className="connect-arrow" aria-hidden="true" /></a>
      <a className="connect-option" href="tel:+917002080020"><span className="connect-icon"><Phone aria-hidden="true" /></span><span><strong>Call our team</strong><span>+91 70020 80020</span></span><ArrowUpRight className="connect-arrow" aria-hidden="true" /></a>
      <a className="connect-option" href="https://www.google.com/maps/place/Madras+Engineering+College/@12.9277504,79.9926235,18z" target="_blank" rel="noreferrer"><span className="connect-icon"><MapPin aria-hidden="true" /></span><span><strong>Come say hello</strong><span>Vellarai, Chennai · Get directions</span></span><ArrowUpRight className="connect-arrow" aria-hidden="true" /></a>
      <p className="connect-visit-note">Planning a campus visit? Contact us first to arrange a suitable time.</p>
    </div>
    <ContactEnquiry />
  </div>
</section>
<section className="page-wrap campus-visit" aria-labelledby="campus-location-heading">
  <div className="visit-heading">
    <span className="connect-kicker">Find your way to MEC</span>
    <h2 id="campus-location-heading">Come for a visit.<br /><span>See the possibilities.</span></h2>
    <p>Discover where your next chapter could begin.<br className="hidden sm:block" /> Find your way to MEC and plan a visit with our team.</p>
  </div>
  <div className="visit-layout">
    <div className="visit-address">
      <span className="visit-pin"><MapPin aria-hidden="true" /></span>
      <span className="tag">Our campus</span>
      <h3>Madras Engineering College</h3>
      <address>Tambaram Road, Vellarai<br />(Chennai Metropolitan Area)<br />Tamil Nadu – 602105, India</address>
      <a className="visit-directions" href="https://www.google.com/maps/dir/?api=1&amp;destination=Madras+Engineering+College+Vellarai+Tamil+Nadu" target="_blank" rel="noreferrer">Get directions <ArrowUpRight aria-hidden="true" /></a>
      <div className="visit-note"><span className="tag">Before you arrive</span><p>Contact our team to arrange your campus visit and confirm a suitable time.</p><a href="tel:+917002080020">Call +91 70020 80020 <ArrowUpRight aria-hidden="true" /></a></div>
    </div>
    <div className="visit-map">
  <iframe
    title="Madras Engineering College campus location on Google Maps"
    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1522.948082346805!2d79.99303879313155!3d12.92798056823309!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f3544431624d%3A0x8224096f361e724c!2sMadras%20Engineering%20College!5e0!3m2!1sen!2sin!4v1750310889046!5m2!1sen!2sin"
    width="1200"
    height="500"
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  />
    </div>
  </div>
</section>




<AdmissionsCta showContactActions />
</PageShell><BlocksSection actionHref="/contact-us?interest=Admissions" /></>}
