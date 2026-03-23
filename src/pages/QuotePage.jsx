const QuotePage = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F4F6F9] text-[#0B0E14]">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-heading font-black uppercase mb-6">Get an Instant <span className="text-[#FF5A00]">Quote</span></h1>
        <p className="font-body text-gray-600 mb-12 text-lg">Calculate your shipment costs instantly by providing your transport requirements below.</p>
        
        <form className="bg-white p-8 rounded-3xl shadow-xl space-y-6 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-heading font-bold mb-2">Origin</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 font-body outline-none focus:border-[#FF5A00]" placeholder="City or Port of Loading" />
            </div>
            <div>
              <label className="block font-heading font-bold mb-2">Destination</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 font-body outline-none focus:border-[#FF5A00]" placeholder="City or Port of Discharge" />
            </div>
          </div>
          
          <div>
            <label className="block font-heading font-bold mb-2">Freight Type</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 font-body outline-none focus:border-[#FF5A00]">
              <option>Ocean Freight (FCL)</option>
              <option>Ocean Freight (LCL)</option>
              <option>Air Cargo</option>
              <option>Land Transport</option>
            </select>
          </div>
          
          <button type="button" className="w-full bg-[#0B0E14] text-white py-5 rounded-xl font-heading font-bold text-lg hover:bg-[#FF5A00] transition-colors mt-4">
            Calculate Estimated Cost
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuotePage;
