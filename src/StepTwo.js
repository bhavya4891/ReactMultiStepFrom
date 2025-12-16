import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

const StepTwo = () => {
    const stepNum = 2;
    const navigate = useNavigate();
    const { formData, updateFormData } = useOutletContext();
    const [facilityType, setFacilityType] = useState(formData.facilityType || '');

    // Set page titles (optional, but not recommended in render)
    React.useEffect(() => {
        const stepTitleElement = document.getElementById("stepTitle");
        if (stepTitleElement) {
            stepTitleElement.textContent = "Facility Details";
        }
        const stepNumberElement = document.getElementById("stepNumber");
        if (stepNumberElement) {
            stepNumberElement.textContent = "Step 2 of 6";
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

    const handleChange = (e) => {
        setFacilityType(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!facilityType) return; // Prevent submit if nothing selected
        updateFormData({ facilityType });
        navigate('/step3');
    };

    return (
        <form onSubmit={handleSubmit}>
            <br />
            <div className="step-box">
                <div style={{ padding: '10px 0px 10px 0px', display: 'grid', rowGap: '10px' }}>
                    <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '24px' }}>Facility and Organization Type</label>
                    <br />
                    <label>
                        <span>Facility Type </span>
                        <span style={{ color: 'red' }}>*</span>
                    </label>
                    <div style={{ padding: '10px 0px 10px 0px', display: 'grid', rowGap: '10px' }}>
                        <div>
                            <input
                                type="radio"
                                id="sameAsLegalEntity"
                                name="facilityType"
                                value="sameAsLegalEntity"
                                checked={facilityType === "sameAsLegalEntity"}
                                onChange={handleChange}
                                required
                            />
                            <label style={{ padding: '0px 0px 0px 10px', fontSize: '16px' }}>Same as Legal Entity Name</label>
                        </div>
                        <div>
                            <input
                                type="radio"
                                id="criticalAccess"
                                name="facilityType"
                                value="criticalAccess"
                                checked={facilityType === "criticalAccess"}
                                onChange={handleChange}
                                required
                            />
                            <label style={{ padding: '0px 0px 0px 10px', fontSize: '16px' }}>Critical Access</label>
                        </div>
                        <div>
                            <input
                                type="radio"
                                id="childrens"
                                name="facilityType"
                                value="childrens"
                                checked={facilityType === "childrens"}
                                onChange={handleChange}
                                required
                            />
                            <label style={{ padding: '0px 0px 0px 10px', fontSize: '16px' }}>Children's</label>
                        </div>
                        <div>
                            <input
                                type="radio"
                                id="longTermAcuteCare"
                                name="facilityType"
                                value="longTermAcuteCare"
                                checked={facilityType === "longTermAcuteCare"}
                                onChange={handleChange}
                                required
                            />
                            <label style={{ padding: '0px 0px 0px 10px', fontSize: '16px' }}>Long-Term Acute Care (LTAC)</label>
                        </div>
                        <div>
                            <input
                                type="radio"
                                id="freeStandingPsychiatric"
                                name="facilityType"
                                value="freeStandingPsychiatric"
                                checked={facilityType === "freeStandingPsychiatric"}
                                onChange={handleChange}
                                required
                            />
                            <label style={{ padding: '0px 0px 0px 10px', fontSize: '16px' }}>Free-Standing Psychiatric</label>
                        </div>
                        <div>
                            <input
                                type="radio"
                                id="other"
                                name="facilityType"
                                value="other"
                                checked={facilityType === "other"}
                                onChange={handleChange}
                                required
                            />
                            <label style={{ padding: '0px 0px 0px 10px', fontSize: '16px' }}>Other</label>
                        </div>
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
                    <div className="grid-16">
                        <button className="solid-button" type="button">Save</button>
                    </div>
                    <div className="grid-16">
                        <button className="solid-button" type="submit">Continue</button>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default StepTwo;