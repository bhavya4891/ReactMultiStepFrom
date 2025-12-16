import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

const StepOne = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useOutletContext();

  const [fields, setFields] = useState({
    name: formData.name || '',
    bName: formData.bName || '',
    isBusinessNameChk: formData.isBusinessNameChk || false,
    fName: formData.fName || '',
    lName: formData.lName || '',
    title: formData.title || '',
    wPhone: formData.wPhone || '',
    cPhone: formData.cPhone || '',
    email: formData.email || ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFields((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'isBusinessNameChk' && checked ? { bName: prev.name } : {})
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateFormData(fields);
    navigate('/step2');
  };

  return (
    <form onSubmit={handleSubmit}>
      <br></br>

      <div className="step-box">
          
        <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
            <label style={{ textAlign: 'left', fontSize: '24px'}}>Identify Healthcare Organization</label>
        </div>

        <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
            <label>
                <span>Legal Entity Name </span>
                <span style={{color: 'red'}}>*</span>
            </label>
            <input class ="input-textbox-style" name="name" type="text" value={fields.name} onChange={handleChange} required />
        </div>

        <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
            <label>
                <span>Doing Business As (d/b/a) Name </span>
                <span style={{color: 'red'}}>*</span>
            </label>
            <input class ="input-textbox-style" name="bName" type="text" value={fields.bName} onChange={handleChange} required />
        </div>

        <div>
            <input type="checkbox" id="sameAsLegalEntity" name="isBusinessNameChk" checked={fields.isBusinessNameChk} onChange={handleChange}/>
            <label style={{padding: '0px 0px 0px 10px', fontSize: '16px'}}>Same as Legal Entity Name</label>
        </div>


        <div style={{ padding: '50px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
            <label style={{ textAlign: 'left', fontSize: '24px'}}>Primary Contact Information</label>
            <label class="status-label" style={{ padding: '10px 0px 0px 0px', textAlign: 'left', fontSize: '12px'}}>Primary contact receives all DNV Healthcare official communications</label>
        </div>

        <div style={{ padding: '25px 0px 10px 0px', display:'flex', gap: '20px'}}>
            <div class="form-group">
                <label style={{ padding: '0px 0px 10px 0px'}}>
                    <span>First Name </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" name="fName" type="text" value={fields.fName} onChange={handleChange} required />
            </div>
            <div class="form-group">
                <label style={{ padding: '0px 0px 10px 0px'}}>
                    <span>Last Name </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" name="lName" type="text" value={fields.lName} onChange={handleChange} required />
            </div>
        </div>

        <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
            <label>
                <span>Title </span>
                <span style={{color: 'red'}}>*</span>
            </label>
            <input class ="input-textbox-style" name="title" type="text" value={fields.title} onChange={handleChange} required/>
        </div>

        <div style={{ padding: '20px 0px 10px 0px', display:'flex', gap: '20px'}}>
            <div class="form-group">
                <label style={{ padding: '0px 0px 10px 0px'}}>
                    <span>Work Phone </span>
                    <span style={{color: 'red'}}>*</span>
                </label>
                <input class ="input-textbox-style" name="wPhone" type="text" value={fields.wPhone} onChange={handleChange} required />
            </div>
            <div class="form-group">
                <label style={{ padding: '0px 0px 10px 0px'}}>Cell Phone</label>
                <input class ="input-textbox-style" name="cPhone" type="text" value={fields.cPhone} onChange={handleChange} />
            </div>
        </div>

        <div style={{ padding: '10px 0px 10px 0px', display:'grid', rowGap:'10px'}}>
            <label>
                <span>Email </span>
                <span style={{color: 'red'}}>*</span>
            </label>
            <input class ="input-textbox-style" name="email" type="email" value={fields.email} onChange={handleChange} required/>
        </div>

        <div style={{ padding: '10px 0px 10px 0px', display:'flex', rowGap:'10px', justifyContent: 'space-between'}}>
            <button class="white-button" type="button" style={{ width: '191px' }}>Send Verification Email</button>
            <button type="button" style={{ width: '86px', height: '24px', borderRadius: '50px', backgroundColor: '#FBEFC4', color: '#A16800', fontSize: '11px', border: 'none'}}>Not Verified</button>
        </div>

      </div>
      <br></br>

      <div style={{ maxWidth: '960px', margin: 'auto' }}>
        <div className="flex-100">
            <div className="grid-16">
                <button className="white-button" type="button">Exit</button>
            </div>
            <div className="grid-16"/>
            <div className="grid-16"/>
            <div className="grid-16"/>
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

export default StepOne;