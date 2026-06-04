/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Profile } from './components/Profile';
import { RegularCourse } from './components/RegularCourse';
import { SpecialClass } from './components/SpecialClass';
import { ContactCta } from './components/ContactCta';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-white text-on-surface font-sans overflow-x-hidden flex flex-col min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Profile />
        <RegularCourse />
        <SpecialClass />
        <ContactCta />
      </main>
      <Footer />
    </div>
  );
}
