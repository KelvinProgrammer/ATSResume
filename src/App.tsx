/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sidebar, TopNav, Hero, ExperienceItems, ProjectCards, TechStack, Contact, Footer, Education } from "./components/Portfolio";

export default function App() {
  return (
    <div className="min-h-screen">
      <TopNav />
      
      <div className="max-w-container-max mx-auto flex flex-col lg:flex-row pt-32 min-h-screen">
        <Sidebar />
        
        <main className="flex-1 lg:ml-72 px-8 lg:pr-0 pb-24 overflow-x-hidden">
          <Hero />
          <ExperienceItems />
          <ProjectCards />
          <Education />
          <TechStack />
          <Contact />
        </main>
      </div>
      
      <Footer />
    </div>
  );
}
