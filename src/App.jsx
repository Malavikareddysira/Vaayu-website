import { useState } from "react";

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">

      <div className="absolute top-40 right-20 w-96 h-96 bg-purple-300 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-20"></div>

     <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

          <div>
            <h1 className="text-4xl font-bold text-indigo-900">
              VAAYU
            </h1>
            <p className="text-xs tracking-[6px] text-gray-500">
              SOLUTIONS
            </p>
          </div>

          <div className="flex gap-8 text-gray-700 font-medium">
            <span>Home</span>
            <span>About</span>
            <span>How It Works</span>
            <span>Knowledge Areas</span>
            <span>Benefits</span>
            <span>Contact</span>
          </div>

<button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-3 rounded-xl">
            Book a Demo
          </button>

        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-8 py-28">
      
      
<div className="grid md:grid-cols-2 gap-16 items-center">

          <div>

            <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium">
              AI Powered Assistant
            </span>
            
            
<h1 className="text-5xl font-bold mt-6 leading-tight text-slate-900">
              Meet Your
              <span className="text-purple-600"> AI Assistant </span>
              for Enterprise Knowledge.
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-8">
              Vaayu Assistant helps employees get instant,
              accurate answers from organizational knowledge,
              policies, procedures, FAQs and enterprise documents.
            </p>

            <div className="flex gap-4 mt-10">

              <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-4 rounded-xl shadow-lg">
                Try Vaayu Assistant
              </button>
            
            </div>

          </div>

          <div>

            <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl">

              <h3 className="font-bold text-xl mb-6">
                Vaayu Assistant
              </h3>

              <div className="bg-gray-100 p-4 rounded-xl mb-4">
                What is the leave policy?
              </div>

              <div className="bg-purple-100 p-4 rounded-xl mb-6">
                Employees are eligible for annual leave according to company HR guidelines.
              </div>

              <div className="bg-slate-50 rounded-xl p-4">

                <p className="font-semibold mb-3">
                  Sources
                </p>
                 
                 <p className="text-sm text-gray-600">
                  vpn_access_guide.pdf
                </p>
                
                <p className="text-sm text-gray-600">
                  laptop_policy.pdf
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>
      <section className="max-w-7xl mx-auto px-8 py-24">

        <h2 className="text-5xl font-bold text-center mb-8">
          What is Vaayu Assistant?
        </h2>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          An enterprise AI assistant powered by Retrieval Augmented Generation (RAG).
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h3 className="font-bold text-xl mb-4">Smart Retrieval</h3>
            <p className="text-gray-600">
              Retrieves relevant information from enterprise documents.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h3 className="font-bold text-xl mb-4">Source Grounded</h3>
            <p className="text-gray-600">
              Answers are backed by enterprise knowledge documents.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h3 className="font-bold text-xl mb-4">Multi-Domain</h3>
            <p className="text-gray-600">
              Covers HR, IT, Security, Operations and FAQs.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h3 className="font-bold text-xl mb-4">Enterprise Ready</h3>
            <p className="text-gray-600">
              Designed for secure organizational knowledge access.
            </p>
          </div>

        </div>

      </section>
      <section className="max-w-7xl mx-auto px-8 py-24">

  <h2 className="text-5xl font-bold text-center mb-16">
    Knowledge Areas
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="text-2xl font-bold mb-4">HR</h3>
      <ul className="space-y-2 text-gray-600">
        <li>✓ Leave Policy</li>
        <li>✓ Attendance Policy</li>
        <li>✓ Work From Home</li>
        <li>✓ Employee Handbook</li>
      </ul>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="text-2xl font-bold mb-4">IT</h3>
      <ul className="space-y-2 text-gray-600">
        <li>✓ VPN Access Guide</li>
        <li>✓ Laptop Policy</li>
        <li>✓ Software Installation</li>
        <li>✓ Password Management</li>
      </ul>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="text-2xl font-bold mb-4">Security</h3>
      <ul className="space-y-2 text-gray-600">
        <li>✓ Cyber Security</li>
        <li>✓ Incident Response</li>
        <li>✓ Phishing Awareness</li>
        <li>✓ Data Privacy</li>
      </ul>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="text-2xl font-bold mb-4">Operations</h3>
      <ul className="space-y-2 text-gray-600">
        <li>✓ Employee Onboarding</li>
        <li>✓ Asset Request Process</li>
        <li>✓ Travel Reimbursement</li>
        <li>✓ Customer Support</li>
      </ul>
    </div>

  </div>

</section>
<section className="max-w-7xl mx-auto px-8 py-24">

  <h2 className="text-5xl font-bold text-center mb-16">
    How It Works
  </h2>

  <div className="grid grid-cols-5 gap-6 text-center">

    <div className="bg-white p-6 rounded-3xl shadow-xl">
      <h3 className="text-3xl font-bold text-purple-600">1</h3>
      <p>Ask</p>
    </div>

    <div className="bg-white p-6 rounded-3xl shadow-xl">
      <h3 className="text-3xl font-bold text-purple-600">2</h3>
      <p>Retrieve</p>
    </div>

    <div className="bg-white p-6 rounded-3xl shadow-xl">
      <h3 className="text-3xl font-bold text-purple-600">3</h3>
      <p>Reason</p>
    </div>

    <div className="bg-white p-6 rounded-3xl shadow-xl">
      <h3 className="text-3xl font-bold text-purple-600">4</h3>
      <p>Generate</p>
    </div>

    <div className="bg-white p-6 rounded-3xl shadow-xl">
      <h3 className="text-3xl font-bold text-purple-600">5</h3>
      <p>Cite Sources</p>
    </div>

  </div>

</section>
<section className="max-w-7xl mx-auto px-8 py-24">

  <div className="grid grid-cols-4 gap-8">

    <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
      <h3 className="text-5xl font-bold text-purple-600">50+</h3>
      <p>Knowledge Documents</p>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
      <h3 className="text-5xl font-bold text-purple-600">5</h3>
      <p>Knowledge Domains</p>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
      <h3 className="text-5xl font-bold text-purple-600">95%</h3>
      <p>Grounded Accuracy</p>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
      <h3 className="text-5xl font-bold text-purple-600">24/7</h3>
      <p>Availability</p>
    </div>

  </div>

</section>
<section className="max-w-7xl mx-auto px-8 py-24">

  <h2 className="text-5xl font-bold text-center mb-16">
    Latest Announcements
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="font-bold text-xl mb-3">
        Updated Work From Home Policy
      </h3>
      <p className="text-gray-600">
        New remote work guidelines effective from next quarter.
      </p>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="font-bold text-xl mb-3">
        VPN Access Process Updated
      </h3>
      <p className="text-gray-600">
        Employees must complete MFA enrollment before access.
      </p>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="font-bold text-xl mb-3">
        Cyber Security Awareness
      </h3>
      <p className="text-gray-600">
        Monthly phishing awareness training is now mandatory.
      </p>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-xl">
      <h3 className="font-bold text-xl mb-3">
        Travel Reimbursement Update
      </h3>
      <p className="text-gray-600">
        Expense claims must be submitted within 30 days.
      </p>
    </div>

  </div>

</section>

      {isChatOpen && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

    <div className="w-[900px] h-[500px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">

      {/* Header */}

     <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white p-6 flex justify-between items-center">

  <div>
    <h2 className="text-3xl font-bold">
      Vaayu Assistant
    </h2>

    <p className="opacity-90">
      Enterprise Knowledge Assistant
    </p>
  </div>

  <button
    onClick={() => setIsChatOpen(false)}
    className="text-4xl font-light"
  >
    ×
  </button>

</div>

      {/* Chat Area */}

    <div className="flex-1 overflow-y-auto p-6">

  <div className="bg-slate-100 p-5 rounded-2xl mb-6 max-w-[80%]">
    Welcome to Vaayu Assistant.
    <br />
    <br />
    How can I help you today?
  </div>

  <h3 className="font-semibold text-purple-700 mb-4">
    Suggested Questions
  </h3>

  <div className="flex flex-wrap gap-3 mb-6">

    <button className="bg-purple-50 border border-purple-200 px-4 py-2 rounded-full">
      Leave Policy
    </button>

    <button className="bg-purple-50 border border-purple-200 px-4 py-2 rounded-full">
      VPN Access
    </button>

    <button className="bg-purple-50 border border-purple-200 px-4 py-2 rounded-full">
      WFH Policy
    </button>

    <button className="bg-purple-50 border border-purple-200 px-4 py-2 rounded-full">
      Travel Claims
    </button>

  </div>

</div>

      {/* Input Area */}

      <div className="border-t p-5 flex gap-3">

        <input
          type="text"
          placeholder="Ask anything about HR, IT, Security or Operations..."
          className="flex-1 border rounded-2xl p-4"
        />

        <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 rounded-2xl">
          Send
        </button>

      </div>

    </div>

  </div>
)}
<button
  onClick={() => setIsChatOpen(!isChatOpen)}
  className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white text-2xl shadow-2xl"
>
  Chat
</button>
<footer className="bg-slate-900 text-white mt-24">

  <div className="max-w-7xl mx-auto px-8 py-12">

    <h2 className="text-3xl font-bold">
      VAAYU SOLUTIONS
    </h2>

    <p className="text-gray-400 mt-4">
  Enterprise AI Knowledge Assistant powered by Retrieval Augmented Generation (RAG) and Agentic AI.
</p>

    <p className="text-gray-500 mt-6">
      © 2026 Vaayu Solutions. All rights reserved.
    </p>

  </div>

</footer>
    </div>
  );
}

export default App;










