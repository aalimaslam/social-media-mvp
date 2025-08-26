import React from 'react';

const PricingPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Pricing</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Basic</h2>
          <p className="text-4xl font-bold mb-4">$10/mo</p>
          <ul className="mb-8">
            <li>Feature 1</li>
            <li>Feature 2</li>
            <li>Feature 3</li>
          </ul>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Subscribe
          </button>
        </div>
        <div className="border rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Pro</h2>
          <p className="text-4xl font-bold mb-4">$20/mo</p>
          <ul className="mb-8">
            <li>Feature 1</li>
            <li>Feature 2</li>
            <li>Feature 3</li>
            <li>Feature 4</li>
          </ul>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
