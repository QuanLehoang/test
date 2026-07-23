import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Timeline from '../components/Timeline';
import Statistics from '../components/Statistics';
import HolidayNotice from '../components/HolidayNotice';
import Promotion from '../components/Promotion';
import Gallery from '../components/Gallery';
import VideoSection from '../components/VideoSection';
import Quote from '../components/Quote';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SocialShare from '../components/SocialShare';

export default function Home(props) {
  return (
    <>
      <Navbar {...props} />
      <main id="main-content">
        <Hero {...props} />
        <Timeline />
        <Statistics />
        <HolidayNotice t={props.t} />
        <Promotion />
        <Gallery />
        <VideoSection />
        <Quote text={props.t.quote} />
        <SocialShare />
        <Contact t={props.t} />
      </main>
      <Footer />
    </>
  );
}
