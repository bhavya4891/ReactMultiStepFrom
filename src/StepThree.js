import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

const StepThree = () => {

  const stepNum = 3;
  const navigate = useNavigate();
  const { formData, updateFormData } = useOutletContext();

    const [isCEONameChk, setCeoNameChk] = useState(formData.isCEONameChk || false);
    const [ceoFName, setCeoFName] = useState(formData.ceoFName || '');
    const [ceoLName, setCeoLName] = useState(formData.ceoLName || '');
    const [ceoPhone, setCeoPhone] = useState(formData.ceoPhone || '');   
    const [ceoEmail, setCeoEmail] = useState(formData.ceoEmail || '');

    const [isDOQNameChk, setDoqNameChk] = useState(formData.isDoqNameChk || false);
    const [doqFName, setDoqFName] = useState(formData.doqFName || '');
    const [doqLName, setDoqLName] = useState(formData.doqLName || '');
    const [doqPhone, setDoqPhone] = useState(formData.doqPhone || '');   
    const [doqEmail, setDoqEmail] = useState(formData.doqEmail || '');

    const [isINVContactNameChk, setInvContactNameChk] = useState(formData.isINVContactNameChk || false);
    const [invCFName, setInvCFName] = useState(formData.invCFName || '');
    const [invCLName, setInvCLName] = useState(formData.invCLName || '');
    const [invCPhone, setInvCPhone] = useState(formData.invCPhone || '');   
    const [invCEmail, setInvCEmail] = useState(formData.invCEmail || '');

    const [invCAddress, setInvCAddress] = useState(formData.invCAddress || '');
    const [invCCity, setINVCCity] = useState(formData.invCCity || '');
    const [invCState, setInvCState] = useState(formData.invCState || '');
    const [invCZipCode, setINVCZipCode] = useState(formData.invCZipCode || '');
    



  // Set page titles (optional, but not recommended in render)
    React.useEffect(() => {
        const stepTitleElement = document.getElementById("stepTitle");
        if (stepTitleElement) {
            stepTitleElement.textContent = "Leadership Contacts";
        }
        const stepNumberElement = document.getElementById("stepNumber");
        if (stepNumberElement) {
            stepNumberElement.textContent = "Step 3 of 6";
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
    // Update central state
    updateFormData({ isCEONameChk, ceoFName, ceoLName, ceoPhone, ceoEmail, isDOQNameChk, doqFName, doqLName, doqPhone, doqEmail, 
        isINVContactNameChk, invCFName, invCLName, invCPhone, invCEmail, invCAddress, invCCity, invCState, invCZipCode });
    // Navigate to the next step
    navigate('/step4');
  };

  const handleCEOSame = (e) => {
    // Access the boolean checked state from the event target
    setCeoNameChk(e.target.checked);
    if(e.target.checked){
        setCeoFName(formData.fName);
        setCeoLName(formData.lName);
        setCeoPhone(formData.wPhone);
        setCeoEmail(formData.email);
    }
    else
    {
           setCeoFName('');
           setCeoLName('');
           setCeoPhone('');
           setCeoEmail('');
    }
  }

  const handleDOQSame = (e) => {
    // Access the boolean checked state from the event target
    setDoqNameChk(e.target.checked);
    if(e.target.checked){
        setDoqFName(formData.fName);
        setDoqLName(formData.lName);
        setDoqPhone(formData.wPhone);
        setDoqEmail(formData.email);
    }
    else
    {
           setDoqFName('');
           setDoqLName('');
           setDoqPhone('');
           setDoqEmail('');
    }
  }

  const handleINVContactNameChk = (e) => {
    // Access the boolean checked state from the event target
    setInvContactNameChk(e.target.checked);
    if(e.target.checked){
        setInvCFName(formData.fName);
        setInvCLName(formData.lName);
        setInvCPhone(formData.wPhone);
        setInvCEmail(formData.email);
    }
    else
    {
           setInvCFName('');
           setInvCLName('');
           setInvCPhone('');
           setInvCEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <br></br>

      <div class="step-box">
        <div style={{ padding: '10px 0px 40px 0px', display:'grid', rowGap:'10px'}}>
            <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '24px' }}>Contact Information</label>
        </div>

        <div class="contact-details-box">
            <div style={{ padding: '10px 0px 20px 0px', display:'grid', rowGap:'10px'}}>
                <label style={{ textAlign: 'left', fontSize: '20px'}}>Chief Executive Officer (CEO)</label>
            </div>

            <div>
                <input type="checkbox" id="ceoSameAsPrimaryContact" checked={isCEONameChk} onChange={handleCEOSame}/>
                <label style={{padding: '0px 0px 0px 10px', fontSize: '16px', fontWeight: 'normal'}}>Same as Primary Contact entered in Step 1</label>
            </div>
            <div style={{ padding: '25px 0px 10px 0px', display:'flex', gap: '20px'}}>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>First Name </span>
                        <span style={{color: 'red'}}>*</span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={ceoFName} onChange={(e) => setCeoFName(e.target.value)}required />
                </div>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>Last Name </span>
                        <span style={{color: 'red'}}>*</span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={ceoLName} onChange={(e) => setCeoLName(e.target.value)}required />
                </div>
            </div>

            <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
                <label>
                    <span>Phone </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" type="text" value={ceoPhone} onChange={(e) => setCeoPhone(e.target.value)}required/>
            </div>

            <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
                <label>
                    <span>Email </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" type="email" value={ceoEmail} onChange={(e) => setCeoEmail(e.target.value)}required/>
            </div>
        </div>
        <br></br>
        <div class="contact-details-box">
            <div style={{ padding: '10px 0px 20px 0px', display:'grid', rowGap:'10px'}}>
                <label style={{ textAlign: 'left', fontSize: '20px'}}>Director of Quality</label>
            </div>

            <div>
                <input type="checkbox" id="directorSameAsPrimaryContact" checked={isDOQNameChk} onChange={handleDOQSame}/>
                <label style={{padding: '0px 0px 0px 10px', fontSize: '16px', fontWeight: 'normal'}}>Same as Primary Contact entered in Step 1</label>
            </div>
            <div style={{ padding: '25px 0px 10px 0px', display:'flex', gap: '20px'}}>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>First Name </span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={doqFName} onChange={(e) => setDoqFName(e.target.value)} />
                </div>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>Last Name </span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={doqLName} onChange={(e) => setDoqLName(e.target.value)} />
                </div>
            </div>

            <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
                <label>
                    <span>Phone </span>
                </label>
                <input class ="input-textbox-style" type="text" value={doqPhone} onChange={(e) => setDoqPhone(e.target.value)}/>
            </div>

            <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
                <label>
                    <span>Email </span>
                </label>
                <input class ="input-textbox-style" type="email" value={doqEmail} onChange={(e) => setDoqEmail(e.target.value)}/>
            </div>
        </div>
        <br></br>
        <div class="contact-details-box">
            <div style={{ padding: '10px 0px 20px 0px', display:'grid', rowGap:'10px'}}>
                <label style={{ textAlign: 'left', fontSize: '20px'}}>Invoicing Contact</label>
            </div>

            <div>
                <input type="checkbox" id="ceoSameAsPrimaryContact" checked={isINVContactNameChk} onChange={handleINVContactNameChk}/>
                <label style={{padding: '0px 0px 0px 10px', fontSize: '16px', fontWeight: 'normal'}}>Same as Primary Contact entered in Step 1</label>
            </div>
            <div style={{ padding: '25px 0px 10px 0px', display:'flex', gap: '20px'}}>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>First Name </span>
                        <span style={{color: 'red'}}>*</span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={invCFName} onChange={(e) => setInvCFName(e.target.value)}required />
                </div>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>Last Name </span>
                        <span style={{color: 'red'}}>*</span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={invCLName} onChange={(e) => setInvCLName(e.target.value)}required />
                </div>
            </div>

            <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
                <label>
                    <span>Phone </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" type="text" value={invCPhone} onChange={(e) => setInvCPhone(e.target.value)}required/>
            </div>

            <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
                <label>
                    <span>Email </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" type="email" value={invCEmail} onChange={(e) => setInvCEmail(e.target.value)}required/>
            </div>

            <div style={{ padding: '10px 0px 20px 0px', display:'grid', rowGap:'10px'}}>
                <label style={{ textAlign: 'left', fontSize: '20px'}}>Billing Address</label>
            </div>

            <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
                <label>
                    <span>Street Address </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" type="text" value={invCAddress} onChange={(e) => setInvCAddress(e.target.value)}required/>
            </div>

            <div style={{ padding: '25px 0px 10px 0px', display:'flex', gap: '20px'}}>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>City </span>
                        <span style={{color: 'red'}}>*</span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={invCCity} onChange={(e) => setINVCCity(e.target.value)}required />
                </div>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>State </span>
                        <span style={{color: 'red'}}>*</span>
                    </label>
                    <select class ="input-textbox-style" value={invCState} onChange={(e) => setInvCState(e.target.value)}required >
                        <option value="">Select State</option>
                        <option value="California">California</option>
                        <option value="Texas">Texas</option>
                        <option value="Nevada">Nevada</option>
                        <option value="Washington">Washington</option>
                    </select>
                </div>
                <div class="form-group">
                    <label style={{ padding: '0px 0px 10px 0px'}}>
                        <span>Zip Code </span>
                        <span style={{color: 'red'}}>*</span>
                    </label>
                    <input class ="input-textbox-style" type="text" value={invCZipCode} onChange={(e) => setINVCZipCode(e.target.value)}required />
                </div>
            </div>

        </div>





      </div>

      <br></br>
      <div style={{ maxWidth: '960px', margin: 'auto' }}>
        <div class="flex-100">
            <div class="grid-16">
                <button class="white-button" type="button" onClick={() => navigate(-1)}>Previous</button>
            </div>
            <div class="grid-16"/>
            <div class="grid-16"/>
            <div class="grid-16"/>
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

export default StepThree;