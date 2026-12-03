import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PracticePillars } from './components/PracticePillars';

const DEFAULT_DOMAIN_BY_MODE = {
  project: 'Electronics & PCB Design',
  hiring: 'Embedded Firmware Engineer',
};

export function App() {
  const [inquiryMode, setInquiryMode] = useState<'project' | 'hiring'>('project');
  const [domainOrRole, setDomainOrRole] = useState(
    DEFAULT_DOMAIN_BY_MODE.project,
  );
  const [details, setDetails] = useState('');
  const [receipt, setReceipt] = useState<string | null>(null);

  const handleModeChange = (mode: 'project' | 'hiring') => {
    setInquiryMode(mode);
    setDomainOrRole(DEFAULT_DOMAIN_BY_MODE[mode]);
    setReceipt(null);
  };

  return (
    <>
      <Header onSelectInquiryMode={handleModeChange} />
      <main>
        <Hero onSelectInquiryMode={handleModeChange} />
        <PracticePillars />
        <ContactSection
          inquiryMode={inquiryMode}
          onChangeMode={handleModeChange}
          domainOrRole={domainOrRole}
          onChangeDomainOrRole={setDomainOrRole}
          details={details}
          onChangeDetails={setDetails}
          receipt={receipt}
          onChangeReceipt={setReceipt}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
