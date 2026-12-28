import { HeroCover } from './components/HeroCover';
import { CountdownBand } from './components/CountdownBand';
import { InvitationFolio } from './components/InvitationFolio';
import { EventDetailsSection } from './components/EventDetailsSection';
import { ComplimentsFooter } from './components/ComplimentsFooter';
import { EnvelopeIntro } from './components/EnvelopeIntro';

export default function App() {
  return (
    <div className="paper-grain min-h-screen overflow-x-clip text-[#1F1D1A]">
      <EnvelopeIntro />
      <main>
        <HeroCover />
        <CountdownBand />
        <InvitationFolio />
        <EventDetailsSection />
      </main>
      <ComplimentsFooter />
    </div>
  );
}
