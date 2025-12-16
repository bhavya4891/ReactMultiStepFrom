import React from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

const Review = () => {

  const stepNum = 6;
  const navigate = useNavigate();
  const { formData } = useOutletContext();

    // Set page titles (optional, but not recommended in render)
    React.useEffect(() => {
        const stepTitleElement = document.getElementById("stepTitle");
        if (stepTitleElement) {
            stepTitleElement.textContent = "Review & Submit";
        }
        const stepNumberElement = document.getElementById("stepNumber");
        if (stepNumberElement) {
            stepNumberElement.textContent = "Step 6 of 6";
        }

        // Set classes for all six status blocks
        for (let i = 1; i <= 6; i++) {
            const statusElement = document.getElementById(`status${i}`);
            if (statusElement) {
                if (i < stepNum) {
                    statusElement.className = "status-div-fill";
                } else if (i === stepNum) {
                    statusElement.className = "status-div-half-fill";
                } else {
                    statusElement.className = "status-div";
                }
            }
        }
    }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send the complete formData to an API
    console.log('Form Submitted:', formData);
    alert('Form submitted successfully!');
    // Redirect to home or a thank you page
    navigate('/', { replace: true });
  };

    return (

        <form onSubmit={handleSubmit}>
            <br />
            <div className="step-box">
                <div style={{ padding: '10px 0px 10px 0px', display: 'grid', rowGap: '10px' }}>
                    <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '24px' }}>Hospital Information</label>
                </div>
                <br/>
                <div class="contact-details-box" style={{ backgroundColor: '#0056a3', color: '#ffffff' }}>
                    <div style={{ padding: '0px 0px 0px 0px', display: 'grid', rowGap: '10px' }}>
                        <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '20px' }}>Basic Information</label>
                    </div>
                </div>
                <div class="contact-details-box" >
                    <div style={{ padding: '25px 0px 10px 0px', display: 'flex', gap: '20px' }}>
                        <div class="form-group"  style={{ display: 'grid',  gridTemplateColumns: 'auto auto',  gridGap: '10px' }}>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#707070' }}>Legal Entity Name</label>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.name}</label>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#707070' }}>d/b/a Name</label>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.bName}</label>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#707070' }}>Primary Contact</label>
                            <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: '#f6f6f6', borderRadius: '8px' }}>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.fName}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.title}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Work: {formData.wPhone}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Email: {formData.email}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Address: {formData.invCAddress}, {formData.invCCity}, {formData.invCState} {formData.invCZip}</label>
                            </div>
                        </div>
                    </div>
                </div>
                <br/>
                <div class="contact-details-box" style={{ backgroundColor: '#0056a3', color: '#ffffff' }}>
                    <div style={{ padding: '0px 0px 0px 0px', display: 'grid', rowGap: '10px' }}>
                        <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '20px' }}>Facility Details</label>
                    </div>
                </div>
                <div class="contact-details-box">
                    <div style={{ padding: '25px 0px 10px 0px', display: 'flex', gap: '20px' }}>
                        <div class="form-group" style={{ display: 'grid', gridTemplateColumns: 'auto auto', gridGap: '10px' }}>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#707070' }}>Facility Type</label>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.facilityType}</label>
                        </div>
                    </div>
                </div>
                <br />
                <div class="contact-details-box" style={{ backgroundColor: '#0056a3', color: '#ffffff' }}>
                    <div style={{ padding: '0px 0px 0px 0px', display: 'grid', rowGap: '10px' }}>
                        <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '20px' }}>Leadership Contacts</label>
                    </div>
                </div>
                <div class="contact-details-box">
                    <div style={{ padding: '25px 0px 10px 0px', display: 'flex', gap: '20px' }}>
                        <div class="form-group" style={{ display: 'grid', gridTemplateColumns: 'auto auto', gridGap: '10px' }}>
                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#707070' }}>CEO</label>
                            <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: '#f6f6f6', borderRadius: '8px' }}>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.ceoFName} {formData.ceoLName}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Phone: {formData.ceoPhone}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Email: {formData.ceoEmail}</label>
                            </div>

                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#707070' }}>Director of Quality</label>
                            <div style={{padding: '10px', display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor:'#f6f6f6', borderRadius: '8px'}}>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.doqFName} {formData.doqLName}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Phone: {formData.doqPhone}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Email: {formData.doqEmail}</label>
                            </div>

                            <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#707070' }}>Invoicing Contact</label>
                            <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor:'#f6f6f6', borderRadius: '8px'}}>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>{formData.invCFName} {formData.invCLName}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Title: {formData.title}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Work: {formData.invCPhone}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Email: {formData.invCEmail}</label>
                                <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '14px', color: '#000000' }}>Billing Address: {formData.invCAddress}, {formData.invCCity}, {formData.invCState} {formData.invCZip}</label>
                            </div>
                        </div>
                    </div>
                </div>
                <br />
                <br />
                <div class="contact-details-box">
                    <div style={{ padding: '0px 0px 0px 0px', display: 'grid', rowGap: '10px' }}>
                        <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '20px' }}>Ready to Submit?</label>
                    </div>
                    <br />
                    <div>
                        <input type="checkbox" id="readyToSubmit" name="isSubmit" />
                        <label style={{ padding: '0px 0px 0px 10px', fontSize: '16px' }}>I certify that all information provided is accurate and complete to the best of my knowledge</label>
                    </div>
                    <br/>
                    <div style={{ padding: '0px 0px 0px 0px', display: 'grid', rowGap: '10px' }}>
                        <label style={{ textAlign: 'left', fontWeight: 'normal', fontSize: '14px', color:'#707070'}}>By submitting this form, you agree to our terms and conditions. DNV will review your application and contact you within 2-3 business days.</label>
                    </div>
                    <br/>
                    <div>
                        <button style={{ width: '165px', margin: '0 10px 0 0' }} className="white-button" type="button">Download as PDF</button>
                        <button style={{ width: '165px' }} className="white-button" type="button">Export to CSV</button>
                    </div>
                </div>
            </div>
            <br />
            <div style={{ maxWidth: '960px', margin: 'auto' }}>
                <div className="flex-100">
                    <div className="grid-16">
                        <button className="white-button" type="button" onClick={() => navigate(-1)}>Previous</button>
                    </div>
                    <div className="grid-16" />
                    <div className="grid-16" />
                    <div className="grid-16" />
                    <div className="grid-16" />
                    <div className="grid-16">
                        <button className="solid-button" type="submit">Submit Application</button>
                    </div>
                </div>
            </div>
        </form>

  );
};

export default Review;