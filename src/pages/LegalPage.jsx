const LegalPage = () => {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#F4F6F9] text-[#0B0E14]">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl bg-white p-12 rounded-[3rem] shadow-xl">
          <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tight uppercase mb-8">
            Legal & <span className="text-[#FF5A00]">Privacy</span>
          </h1>
          
          <div className="prose prose-lg max-w-none font-body text-gray-700">
             <h3 className="font-heading font-bold text-2xl text-[#0B0E14] mb-4">1. Acceptance of Terms</h3>
             <p className="mb-8">By accessing and using OmniRoute Logistics platforms, you adhere to all local transport compliance and cyber regulations regarding the exchange of shipment tracking data. Misuse of the API endpoints will result in account termination.</p>
  
             <h3 className="font-heading font-bold text-2xl text-[#0B0E14] mb-4">2. Cargo Liability & Insurance</h3>
             <p className="mb-8">OmniRoute acts strictly as a freight forwarder and technology provider. While all shipments are verified by blockchain logs, standard liability covers $2.00 per kilogram. Optional comprehensive insurance must be explicitly selected during the quote process.</p>
  
             <h3 className="font-heading font-bold text-2xl text-[#0B0E14] mb-4">3. Data Privacy</h3>
             <p className="mb-8">Your supply chain data is encrypted symmetrically using AES-256. Tracking tokens and geolocation datasets are stored redundantly and purged 90 days post-delivery in accordance with GDPR and CCPA rulings. OmniRoute will never sell vendor lists to third-party analysts.</p>
  
             <h3 className="font-heading font-bold text-2xl text-[#0B0E14] mb-4">4. Governing Law</h3>
             <p>This overarching agreement is governed by the laws of the State of New York, USA, without regard to conflict of law principles. Any legal suites must be initiated in the Manhattan District Court.</p>
          </div>
        </div>
      </div>
    );
  };
  
  export default LegalPage;
