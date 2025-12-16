import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';

import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';
import StepFour from './StepFour';
import StepFive from './StepFive';
import Review from './Review';

const steps = [
  { title: "New DNV Quote Request", label: "DNV Quote Request" },
  { title: "Facility Details", label: "Facility Details" },
  { title: "Leadership Contacts", label: "Leadership Contacts" },
  { title: "Site Information", label: "Site Information" },
  { title: "Services & Certifications", label: "Services & Certifications" },
  { title: "Review & Submit", label: "Review & Submit" }
];

function getStepIndex(pathname) {
  if (pathname === "/") return 0;
  if (pathname.startsWith("/step")) {
    const n = parseInt(pathname.replace("/step", ""), 10);
    if (!isNaN(n) && n >= 1 && n <= 6) return n - 1;
  }
  if (pathname === "/review") return 5;
  return 0;
}

const Stepper = ({ currentStep }) => (
  <div className="flex-100">
    {steps.map((step, idx) => (
      <div className="grid-16" key={step.label}>
        <div
          className={
            idx < currentStep
              ? "status-div-fill"
              : idx === currentStep
              ? "status-div-half-fill"
              : "status-div"
          }
        />
        <label className="status-label">{step.label}</label>
      </div>
    ))}
  </div>
);

const CreateForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    // ...add other fields as needed
  });

  const updateFormData = (data) => {
    setFormData((prevData) => ({ ...prevData, ...data }));
  };

  const location = useLocation();
  const currentStep = getStepIndex(location.pathname);

  return (
    <div>
      <div className="flex-100" style={{ backgroundColor: '#0056a3', height: '72px' }}>
        <label style={{ padding: '24px 0px 0px 30px', color: 'white', fontSize: '20px', fontWeight: '700' }}>DNV Healthcare</label>
        <label style={{ padding: '28px 20px 0px 40px', color: 'white', fontSize: '16px', fontWeight: 'bold' }}>Katherine Martinez</label>
      </div>
      <div style={{ padding: '20px', maxWidth: '960px', margin: 'auto' }}>
        <div className="flex-100">
          <h1 className="text-font-color" style={{ textAlign: 'left', fontSize: '32px' }}>
            {steps[currentStep]?.title || "Step Title"}
          </h1>
          <h5 className="text-font-color" style={{ textAlign: 'right', fontSize: '16px' }}>
            Step {currentStep + 1} of 6
          </h5>
        </div>
        <Stepper currentStep={currentStep} />
        <br />
        <br />
        <Outlet context={{ formData, updateFormData }} />
        <div className="floating-container">
          <a href="#" className="floating-button">Support Chat</a>
        </div>
      </div>
    </div>
  );
};

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<CreateForm />}>
        <Route index element={<StepOne />} />
        <Route path="step2" element={<StepTwo />} />
        <Route path="step3" element={<StepThree />} />
        <Route path="step4" element={<StepFour />} />
        <Route path="step5" element={<StepFive />} />
        <Route path="review" element={<Review />} />
      </Route>
    </Routes>
  </Router>
);

export default App;