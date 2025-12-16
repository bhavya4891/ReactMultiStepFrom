import React, { useRef, useState } from "react";
import { useNavigate, useOutletContext } from 'react-router-dom';
import { UploadCloud } from 'react-feather'
import { FileText } from 'react-feather';

const StepFour = () => {

    const stepNum = 4;
    const navigate = useNavigate();
    const { formData, updateFormData } = useOutletContext();
    const [locationType, setLocationType] = useState(formData.locationType || '');



    // Set page titles (optional, but not recommended in render)
    React.useEffect(() => {
        const stepTitleElement = document.getElementById("stepTitle");
        if (stepTitleElement) {
            stepTitleElement.textContent = "Site Information";
        }
        const stepNumberElement = document.getElementById("stepNumber");
        if (stepNumberElement) {
            stepNumberElement.textContent = "Step 4 of 6";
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

        if (formData.locationType && locationType != '') {
            handleButtonClick(formData.locationType);
        }

    }, []);



    const handleSubmit = (e) => {
        e.preventDefault();
        // Update central state
        updateFormData({ locationType });
        // Navigate to the next step
        navigate('/step5');
    };

    const handleButtonClick = (locationType) => {
        setLocationType(locationType);
        const singleBtn = document.getElementById(`single`);
        const multipleBtn = document.getElementById(`multiple`);
        var x = document.getElementById("multipleHide");

        if (locationType === 'single') {
            if (singleBtn) {
                singleBtn.className = "multiline-button-active";
            }
            if (multipleBtn) {
                multipleBtn.className = "multiline-button";
                x.style.display = "none";
            }
        }
        else {
            if (singleBtn) {
                singleBtn.className = "multiline-button";
            }
            if (multipleBtn) {
                multipleBtn.className = "multiline-button-active";
                x.style.display = "grid";
            }
        }
    };

    const fileInputRef = useRef(null);

    const [file, setFile] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [error, setError] = useState("");

    const validateAndSetFile = (selectedFile) => {
        if (!selectedFile) return;

        if (!selectedFile.name.endsWith(".csv")) {
            setError("Only CSV files are allowed.");
            return;
        }

        setError("");
        setFile(selectedFile);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        validateAndSetFile(e.dataTransfer.files[0]);
    };

    return (
        <form onSubmit={handleSubmit}>
            <br></br>

            <div class="step-box">
                <div style={{ padding: '10px 0px 10px 0px', display: 'grid', rowGap: '10px' }}>
                    <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '24px', color: '#343434' }}>Do you have multiple sites or locations?</label>
                </div>
                <div style={{ padding: '25px 0px 10px 0px', display: 'flex', gap: '20px' }}>
                    <div class="form-group" >
                        <button id="single" class="multiline-button" type="button" onClick={() => handleButtonClick('single')}>
                            <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#343434' }}>Single Location</span><br /> <br />
                            <span style={{ fontWeight: 'normal', fontSize: '16px', color: '#707070' }}>We operate from one facility only</span>
                        </button>
                    </div>
                    <div class="form-group">
                        <button id="multiple" className="multiline-button" type="button" onClick={() => handleButtonClick('multiple')}>
                            <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#343434' }}>Multiple Locations</span><br /> <br />
                            <span style={{ fontWeight: 'normal', fontSize: '16px', color: '#707070' }}>We have multiple facilities or practice locations</span>
                        </button>
                    </div>
                </div>

                <div id="multipleHide" style={{ padding: '50px 0px 10px 0px', display: 'none', gap: '20px' }}>
                    <div style={{ padding: '10px 0px 10px 0px' }}>
                        <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '24px', color: '#343434' }}>How would you like to add your site information?</label>
                    </div>
                    <div class="blue-div" style={{ height: '102px' }}>
                        <div style={{ padding: '24px' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#343434' }}>Upload CSV / Excel</span><br /> <br />
                            <span style={{ fontWeight: 'normal', fontSize: '16px', color: '#707070' }}>Upload a spreadsheet with all site information</span>
                        </div>
                    </div>
                    <div class="blue-div" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ height: '299px', margin: '24px' }}
                            className={`dropzone ${dragOver ? "active" : ""}`}
                            onDragOver={(e) => {
                                e.preventDefault();
                                setDragOver(true);
                            }}
                            onDragLeave={() => setDragOver(false)}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current.click()}
                        >

                            <div style={{ display: 'flex', justifyContent: 'center', padding: '36px 0px 10px 0px' }}>
                                <UploadCloud width={48} height={36} color="#808080" />
                            </div>
                            <h4 style={{ textAlign: 'center' }}>Upload Site Information</h4>
                            <p style={{ textAlign: 'center' }}>Drag and drop your CSV or Excel file here, or click to select</p>

                            <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0px 0px 0px' }}>
                                <button class="solid-button" style={{ width: '113px', height: '35px' }} type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        fileInputRef.current.click();
                                    }}>
                                    Select File
                                </button>
                            </div>
                            <br/>
                            <div style={{ display: 'flex', justifyContent: 'center', padding: '0px 0px 0px 0px' }}>
                                <a
                                    href="/template.csv"
                                    download
                                    className="template-link"
                                    onClick={(e) => e.stopPropagation()}>
                                    Download CSV Template
                                </a>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".csv"
                                    hidden
                                    onChange={(e) => validateAndSetFile(e.target.files[0])}
                                />
                            </div>
                        </div>
                        <div style={{ padding: '0px 0px 0px 24px' }}>
                            <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '16px', color: '#343434' }}>Uploaded</label>
                        </div>
                        {error && <div className="error">{error}</div>}
                        {file && (
                            <>

                                <div className="file-card">
                                    <div className="file-info">
                                        <span className="file-icon">📄</span>
                                        <div style={{ display: 'flex', flexDirection: 'column', background: 'white', width: '86%' }}>
                                            <div>
                                                <span style={{ margin: '0px 0px 0px 20px', fontWeight: 'normal', fontSize: '14px', color: '#343434' }}>{file.name}</span>
                                                <span className="preview" style={{ margin: '2px 0px 0px 20px', fontWeight: 'bold', fontSize: '12px', color: '#0056a3' }}>Preview</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="file-meta">
                                        <span>{(file.size / 1024 / 1024).toFixed(1)} MB</span>
                                        <button
                                            type="button"
                                            className="remove-btn"
                                            onClick={() => setFile(null)}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <br></br>
            <div style={{ maxWidth: '960px', margin: 'auto' }}>
                <div class="flex-100">
                    <div class="grid-16">
                        <button class="white-button" type="button" onClick={() => navigate(-1)}>Previous</button>
                    </div>
                    <div class="grid-16" />
                    <div class="grid-16" />
                    <div class="grid-16" />
                    <div class="grid-16">
                        <button class="solid-button" type="button">Save</button>
                    </div>
                    <div class="grid-16">
                        <button class="solid-button" type="submit">Continue</button>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default StepFour;