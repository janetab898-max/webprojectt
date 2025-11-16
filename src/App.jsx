import React, { useRef } from 'react';
import Feature from './components/Feature';
import Home from './components/Home';
import Rooms from './components/Rooms';
import Testimonial from './components/Testimonial';
import Appointment from './components/Appointment';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import { useScrollFade } from './hooks/useScrollFade';

function App() {
  // Scroll refs
  const homeRef = useRef(null);
  const featureRef = useRef(null);
  const roomsRef = useRef(null);
  const testimonialRef = useRef(null);
  const appointmentRef = useRef(null);
  const contactRef = useRef(null);

  // Scroll function
  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
  };

  // Fade-in hooks
  const [featureFadeRef, featureVisible] = useScrollFade();
  const [roomsFadeRef, roomsVisible] = useScrollFade();
  const [testimonialFadeRef, testimonialVisible] = useScrollFade();
  const [appointmentFadeRef, appointmentVisible] = useScrollFade();
  const [contactFadeRef, contactVisible] = useScrollFade();

  // Combine refs helper
  const combineRefs = (ref1, ref2) => (el) => {
    ref1.current = el;
    ref2.current = el;
  };

  return (
    <div>
      <Home
        scrollToSection={scrollToSection}
        refs={{ homeRef, featureRef, roomsRef, testimonialRef, appointmentRef, contactRef }}
      />

      <div
        ref={combineRefs(featureRef, featureFadeRef)}
        className={featureVisible ? 'fade-in' : 'fade-out'}
      >
        <Feature />
      </div>

      <div
        ref={combineRefs(roomsRef, roomsFadeRef)}
        className={roomsVisible ? 'fade-in' : 'fade-out'}
      >
        <Rooms />
      </div>

      <div
        ref={combineRefs(testimonialRef, testimonialFadeRef)}
        className={testimonialVisible ? 'fade-in' : 'fade-out'}
      >
        <Testimonial />
      </div>

      <div
        ref={combineRefs(appointmentRef, appointmentFadeRef)}
        className={appointmentVisible ? 'fade-in' : 'fade-out'}
      >
        <Appointment />
      </div>

      <div
        ref={combineRefs(contactRef, contactFadeRef)}
        className={contactVisible ? 'fade-in' : 'fade-out'}
      >
        <ContactUs />
      </div>

      <Footer />
    </div>
  );
}

export default App;
