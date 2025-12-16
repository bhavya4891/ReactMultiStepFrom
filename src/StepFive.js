import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

const StepFive = () => {

    const stepNum = 5;
    const navigate = useNavigate();
    const { formData, updateFormData } = useOutletContext();
    // Set page titles (optional, but not recommended in render)
    React.useEffect(() => {
        const stepTitleElement = document.getElementById("stepTitle");
        if (stepTitleElement) {
            stepTitleElement.textContent = "Services & Certifications";
        }
        const stepNumberElement = document.getElementById("stepNumber");
        if (stepNumberElement) {
            stepNumberElement.textContent = "Step 5 of 6";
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

    function DateInput({ label, values, onAdd, onRemove }) {
        const [value, setValue] = useState("");

        return (
            <div className="date-section">
                <label style={{ fontWeight: 'bold', fontSize: '16px', color: '#343434' }}>{label}</label>
                <br />
                <br />
                <input
                    type="date"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onBlur={() => {
                        onAdd(value);
                        setValue("");
                    }}
                    className="input-textbox-style"
                    style={{ padding: '0px' }}
                />

                <div className="tags">
                    {values.map((v) => (
                        <span className="tag blue" key={v} style={{ height: '31px' }}>
                            {v}
                            <button class="tag blue" type="button" onClick={() => onRemove(v)}>
                                ×
                            </button>
                        </span>
                    ))}
                </div>
            </div>
        );
    }

    const SERVICES = {
        emergency: {
            label: "Emergency & Critical Care",
            items: [
                "Emergency Department",
                "Neonatal Intensive Care Services",
                "Pediatric Intensive Care Services",
                "Pediatric Intensive Care Services",
            ],
        },
        cardiac: {
            label: "Cardiac Services",
            items: [
                "Cardiac Catheterization Laboratory",
                "Open Heart",
            ],
        },
        diagnostic: {
            label: "Diagnostic Services",
            items: [
                "Magnetic Resonance Imaging (MRI)",
                "Diagnostic Radioisotope Facility",
                "Lithotripsy",
            ],
        },
    };

    const [form, setForm] = useState({
        services: {},
        otherService: "",
        standards: [],
        expirationDate: "",
        applicationDate: "",
        thrombolyticDates: [],
        thrombectomyDates: [],
    });

    const [showOther, setShowOther] = useState(false);
    const [otherService, setOtherService] = useState("");
    const [selected, setSelected] = useState({});

    const toggleService = (group, service) => {
        setForm((prev) => ({
            ...prev,
            services: {
                ...prev.services,
                [group]: {
                    ...prev.services[group],
                    [service]: !prev.services[group]?.[service],
                },
            },
        }));
    };

    const addStandard = (value) => {
        if (value && !form.standards.includes(value)) {
            setForm({ ...form, standards: [...form.standards, value] });
        }
    };

    const removeItem = (key, value) => {
        setForm({
            ...form,
            [key]: form[key].filter((v) => v !== value),
        });
    };

    const addDate = (key, value) => {
        if (value && !form[key].includes(value)) {
            setForm({ ...form, [key]: [...form[key], value] });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Update central state
        updateFormData({ });
        // Navigate to the next step
        navigate('/review');
    };    

    const handleCheckbox = (group, value) => {
        setSelected((prev) => ({
            ...prev,
            [group]: {
                ...prev[group],
                [value]: !prev[group]?.[value],
            },
        }));
    };

    return (
        <form onSubmit={handleSubmit}>
            <br></br>

            <div class="step-box">

                <div style={{ padding: '10px 0px 10px 0px', display: 'grid', rowGap: '10px' }}>
                    <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '24px' }}>Service Offering</label>
                </div>

                <h3 className="link">All Services</h3>

                <input className="input-textbox-style" placeholder="Search services..." />
                <br />
                <br />
                <br />
                <div className="grid">
                    {Object.entries(SERVICES).map(([key, group]) => (
                        <div className="card" key={key}>
                            <h4>{group.label}</h4>
                            {group.items.map((item) => (
                                <label key={item} className="checkbox">
                                    <input
                                        type="checkbox"
                                        checked={!!form.services[key]?.[item]}
                                        onChange={() => toggleService(key, item)}
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    className="add-btn"
                    onClick={() => setShowOther(true)}
                >
                    + Add Other Service
                </button>

                {showOther && (
                    <div className="other-card">
                        <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '16px', color: '#343434' }}>Other Service</label>

                        <div style={{ display: 'flex' }}>
                            <input className="input-textbox-style"
                                type="text"
                                placeholder="Specify other service"
                                value={otherService}
                                onChange={(e) => setOtherService(e.target.value)}
                            />
                            <button
                                type="button"
                                className="close-btn"
                                onClick={() => {
                                    setShowOther(false);
                                    setOtherService("");
                                }}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                )}

                <div style={{ marginTop: '16px', padding: '24px 0px' }}>
                    <label style={{ textAlign: 'left', fontWeight: 'bold', fontSize: '24px', color: '#343434' }}>Standards to Apply</label>
                </div>

                <select
                    className="input-textbox-style"
                    onChange={(e) => addStandard(e.target.value)} 
                >
                    <option value="">Select Standard(s)</option>
                    <option value="Action 1">Action 1</option>
                    <option value="Action 2">Action 2</option>
                    <option value="Action 3">Action 3</option>
                </select>
                <br />
                <br />
                <div className="tags">
                    {form.standards.map((s) => (
                        <span className="add-btn" key={s} style={{ marginRight: '8px' }}>
                            {s}
                            <button style={{ marginLeft: '8px', border:'none', background :'none'}} type="button" onClick={() => removeItem("standards", s)}>
                                ×
                            </button>
                        </span>
                    ))}
                </div>

                <br />

                <div style={{ display: 'flex', flexDirection: 'row', gap: '20px', width: '100%'}}>
                    <div class="form-group">
                        <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '16px', color: '#343434' }}>Expiration Date of Current Stroke Certification</label>
                        <input style={{ padding: '0px 10px 0px 0px' }}
                            type="date"
                            value={form.expirationDate}
                            onChange={(e) =>
                                setForm({ ...form, expirationDate: e.target.value })
                            }
                            class="input-textbox-style"
                        />
                    </div>
                    <div class="form-group" >
                        <label style={{ padding: '0px 0px 10px 0px', fontWeight: 'bold', fontSize: '16px', color: '#343434' }}>Date of Application</label>
                        <input style={{ padding: '0px 0px 0px 0px' }}
                            type="date"
                            value={form.applicationDate}
                            onChange={(e) =>
                                setForm({ ...form, applicationDate: e.target.value })
                            }
                            class="input-textbox-style" 
                        />
                    </div>
                </div>

                <br />
                <br />

                <DateInput
                    label="Dates of last twenty-five thrombolytic administrations"
                    values={form.thrombolyticDates}
                    onAdd={(v) => addDate("thrombolyticDates", v)}
                    onRemove={(v) => removeItem("thrombolyticDates", v)}
                />

                <br />
                <br />

                <DateInput
                    label="Dates of last fifteen thrombectomies"
                    values={form.thrombectomyDates}
                    onAdd={(v) => addDate("thrombectomyDates", v)}
                    onRemove={(v) => removeItem("thrombectomyDates", v)}
                />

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

export default StepFive;