
import SmartForm from './components/sections/SmartForm';
import TrustSignals from './components/sections/TrustSignals';
import FAQ from './components/sections/FAQ';
import { Suspense } from 'react';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Footer from './components/sections/Footer';


export default function Home() {
  return (
    <main>
       <Hero/>
      <Services/>
      <TrustSignals />
      <Suspense fallback={<div>Loading form...</div>}>
        <SmartForm />
      </Suspense>
      <FAQ />
      <Footer/>
    </main>
  );
}