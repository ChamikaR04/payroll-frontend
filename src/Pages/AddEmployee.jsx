import React, { useState } from "react";
import "../Styles/AddEmployee.css";
import { employeeService } from "../Services/employeeService";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Navigate, useNavigate } from "react-router-dom";

const CompleteEmployeeForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [theme, setTheme] = useState("light");
  const [imagePreview, setImagePreview] = useState(null);
  const [showIncentiveModal, setShowIncentiveModal] = useState(false);
  const [incentiveTitle, setIncentiveTitle] = useState("");
  const [incentiveAmount, setIncentiveAmount] = useState("");
  const [image, setImage] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const [personalDetails, setPersonalDetails] = useState({
    displayName: "",
    f_name: "",
    m_name: "",
    l_name: "",
    nic: "",
    email: "",
    mobile1: "",
    mobile2: "",
    address: "",
    gender: "",
    civil_status: "",
    category: "",
    salary_status: "",
    qualification: "",
  });

  const [employeeDetails, setEmployeeDetails] = useState({
    epf_no: "",
    join_date: "",
    resign_date: "",
    department: "",

    bank: "",
    branch: "",
    account_number: "",
    remarks: "",
  });

  const [compensation, setCompensation] = useState({
    basic_salary: 0,
    budget_allowance: 0,
    service_incentive: 0,
    special_incentive: 0,
    grand_incentive: 0,
    transport_fee: 0,
    attendance_bonus: 0,
    adjustment: 0,
    ot_allowed: false,
    late_allowed: false,
    etf_epf_allowed: false,
  });

  const [dynamicIncentives, setDynamicIncentives] = useState([]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const validateStep = () => {
    setErrorMessage("");

    if (currentStep === 1) {
      const required = [
        personalDetails.displayName,
        personalDetails.f_name,
        personalDetails.l_name,
        personalDetails.nic,
        personalDetails.email,
        personalDetails.mobile1,
        personalDetails.address,
        personalDetails.gender,
        personalDetails.civil_status,
        personalDetails.category,
        personalDetails.salary_status,
      ];

      if (required.some((field) => field === "")) {
        setErrorMessage("Please fill all required personal details.");
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(personalDetails.email)) {
        setErrorMessage("Please enter a valid email address.");
      }
    }

    if (currentStep === 2) {
      const required = [
        employeeDetails.epf_no,
        employeeDetails.join_date,
        employeeDetails.department,
        employeeDetails.bank,
        employeeDetails.branch,
        employeeDetails.account_number,
      ];

      if (required.some((field) => !field || field === "")) {
        setErrorMessage("Please fill all required employee details.");
        return false;
      }
      if (employeeDetails.join_date > new Date()) {
        setErrorMessage("Join date cannot be in the future");
        return false;
      }
    }

    return true;
  };

  const handleAddIncentive = () => {
    if (incentiveTitle && incentiveAmount) {
      setDynamicIncentives([
        ...dynamicIncentives,
        { id: Date.now(), title: incentiveTitle, amount: incentiveAmount },
      ]);
      setIncentiveTitle("");
      setIncentiveAmount("");
      setShowIncentiveModal(false);
    }
  };

  const handleDeleteIncentive = (id) => {
    setDynamicIncentives(dynamicIncentives.filter((item) => item.id !== id));
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    const cleanIncentives = dynamicIncentives.map(({ title, amount }) => ({
      title,
      amount: parseInt(amount),
    }));

    const formData = {
      displayName: personalDetails.displayName,
      f_name: personalDetails.f_name,
      m_name: personalDetails.m_name,
      l_name: personalDetails.l_name,
      nic: personalDetails.nic,
      email: personalDetails.email,
      qualification: personalDetails.qualification,
      gender: personalDetails.gender,
      civil_status: personalDetails.civil_status,
      mobile1: personalDetails.mobile1,
      mobile2: personalDetails.mobile2,
      address: personalDetails.address,
      category: personalDetails.category,

      epf_no: employeeDetails.epf_no,
      join_date: employeeDetails.join_date,
      resign_date: employeeDetails.resign_date,
      department: employeeDetails.department,
      salary_status: employeeDetails.salary_status,
      bank: employeeDetails.bank,
      branch: employeeDetails.branch,
      account_number: employeeDetails.account_number,
      remarks: employeeDetails.remarks,

      basic_salary: compensation.basic_salary,
      budget_allowance: compensation.budget_allowance,
      service_incentive: compensation.service_incentive,
      special_incentive: compensation.special_incentive,
      grand_incentive: compensation.grand_incentive,
      transport_fee: compensation.transport_fee,
      attendance_bonus: compensation.attendance_bonus,
      adjustment: compensation.adjustment,
      ot_allowed: compensation.ot_allowed,
      late_allowed: compensation.late_allowed,
      etf_epf_allowed: compensation.epfEtfAllowed,

      dynamicIncentives: dynamicIncentives.length > 0 ? cleanIncentives : [],
    };

    try {
      await employeeService.addEmployee(formData, image);
      alert("Form submitted successfully!");
    } catch (error) {
      console.error("Error adding employee:", error);
    }
    navigate("/empTable");
  };

  const handleCancel = () => {
    if (
      window.confirm(
        "Are you sure you want to cancel? All entered data will be lost."
      )
    ) {
      setCurrentStep(1);
      setPersonalDetails({
        displayName: "",
        f_name: "",
        m_name: "",
        l_name: "",
        nic: "",
        email: "",
        mobile1: "",
        mobile2: "",
        address: "",
        gender: "",
        civil_status: "",
        category: "",
        salary_status: "",
        qualification: "",
      });
      setEmployeeDetails({
        epf_no: "",
        join_date: "",
        resign_date: "",
        department: "",
        bank: "",
        branch: "",
        account_number: "",
        remarks: "",
      });
      setCompensation({
        basic_salary: 0,
        budget_allowance: 0,
        service_incentive: 0,
        special_incentive: 0,
        grand_incentive: 0,
        transport_fee: 0,
        attendance_bonus: 0,
        adjustment: 0,
        ot_allowed: false,
        late_allowed: false,
        etf_epf_allowed: false,
      });
      setDynamicIncentives([]);
      setImagePreview(null);
    }
    navigate("/empTable");
  };

  return (
    <div className={`app-container ${theme}`} data-theme={theme}>
      <div className="container">
        <div className="form-wrapper">
          <h1 className="form-title">ADD NEW EMPLOYEE</h1>

          <button className="theme-toggle" onClick={toggleTheme}>
            <span className="theme-icon">🌓</span>
          </button>

          {/* Progress Steps */}
          <div className="progress-container">
            <div
              className={`step ${currentStep >= 1 ? "active" : ""} ${
                currentStep > 1 ? "completed" : ""
              }`}
            >
              <div className="step-circle">
                <span className="step-icon">✓</span>
                <span className="step-number">1</span>
              </div>
              <span className="step-label">Personal Details</span>
            </div>
            <div
              className={`step-line ${currentStep > 1 ? "active" : ""}`}
            ></div>

            <div
              className={`step ${currentStep >= 2 ? "active" : ""} ${
                currentStep > 2 ? "completed" : ""
              }`}
            >
              <div className="step-circle">
                <span className="step-icon">📋</span>
                <span className="step-number">2</span>
              </div>
              <span className="step-label">Employee Details</span>
            </div>
            <div
              className={`step-line ${currentStep > 2 ? "active" : ""}`}
            ></div>

            <div
              className={`step ${currentStep >= 3 ? "active" : ""} ${
                currentStep > 3 ? "completed" : ""
              }`}
            >
              <div className="step-circle">
                <span className="step-icon">💰</span>
                <span className="step-number">3</span>
              </div>
              <span className="step-label">Compensation</span>
            </div>
            <div
              className={`step-line ${currentStep > 3 ? "active" : ""}`}
            ></div>

            <div className={`step ${currentStep >= 4 ? "active" : ""}`}>
              <div className="step-circle">
                <span className="step-icon">📚</span>
                <span className="step-number">4</span>
              </div>
              <span className="step-label">Learning & Dynamic</span>
            </div>
          </div>

          {/* Step 1: Personal Details */}
          {currentStep === 1 && (
            <>
              <h2 className="section-title">Personal Details</h2>
              <div className="form-grid">
                <div className="left-column">
                  <div className="upload-container">
                    <div className="image-preview">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" />
                      ) : (
                        <span className="upload-placeholder">👤</span>
                      )}
                    </div>
                    <button
                      type="button"
                      className="upload-btn"
                      onClick={() =>
                        document.getElementById("fileInput").click()
                      }
                    >
                      <span className="upload-icon">📤</span> Upload Image
                    </button>
                    <input
                      type="file"
                      id="fileInput"
                      accept=".JPEG,.JPG,.PNG,.PDF"
                      hidden
                      onChange={handleImageUpload}
                    />
                  </div>

                  <select
                    className="form-input"
                    value={personalDetails.gender}
                    onChange={(e) =>
                      setPersonalDetails({
                        ...personalDetails,
                        gender: e.target.value,
                      })
                    }
                  >
                    <option value="">Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>

                  <select
                    className="form-input"
                    value={personalDetails.civil_status}
                    onChange={(e) =>
                      setPersonalDetails({
                        ...personalDetails,
                        civil_status: e.target.value,
                      })
                    }
                  >
                    <option value="">Civil Status</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>

                  <select
                    className="form-input"
                    value={personalDetails.category}
                    onChange={(e) =>
                      setPersonalDetails({
                        ...personalDetails,
                        category: e.target.value,
                      })
                    }
                  >
                    <option value="">Category</option>
                    <option value="fulltime">Full Time</option>
                    <option value="parttime">Part Time</option>
                    <option value="contract">Contract</option>
                    <option value="intern">Intern</option>
                  </select>
                </div>

                <div className="right-column">
                  <div className="form-row">
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Display Name"
                      value={personalDetails.displayName}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          displayName: e.target.value,
                        })
                      }
                    />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="First Name"
                      value={personalDetails.f_name}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          f_name: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="form-row">
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Middle Name"
                      value={personalDetails.m_name}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          m_name: e.target.value,
                        })
                      }
                    />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Last Name"
                      value={personalDetails.l_name}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          l_name: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="form-row">
                    <input
                      type="text"
                      className="form-input"
                      placeholder="NIC"
                      value={personalDetails.nic}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          nic: e.target.value,
                        })
                      }
                    />
                    <input
                      type="email"
                      className="form-input"
                      placeholder="Email"
                      value={personalDetails.email}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          email: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="form-row">
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="Contact Num"
                      value={personalDetails.mobile1}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          mobile1: e.target.value,
                        })
                      }
                    />
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="Contact Num"
                      value={personalDetails.mobile2}
                      onChange={(e) =>
                        setPersonalDetails({
                          ...personalDetails,
                          mobile2: e.target.value,
                        })
                      }
                    />
                  </div>

                  <input
                    type="text"
                    className="form-input full-width"
                    placeholder="Address"
                    value={personalDetails.address}
                    onChange={(e) =>
                      setPersonalDetails({
                        ...personalDetails,
                        address: e.target.value,
                      })
                    }
                  />

                  <div className="salary-status-group">
                    <label className="salary-label">Salary Status:</label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="salaryStatus"
                          value="daily"
                          checked={personalDetails.salary_status === "daily"}
                          onChange={(e) =>
                            setPersonalDetails({
                              ...personalDetails,
                              salary_status: e.target.value,
                            })
                          }
                        />
                        <span className="radio-custom"></span>
                        Daily
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="salaryStatus"
                          value="monthly"
                          checked={personalDetails.salary_status === "monthly"}
                          onChange={(e) =>
                            setPersonalDetails({
                              ...personalDetails,
                              salary_status: e.target.value,
                            })
                          }
                        />
                        <span className="radio-custom"></span>
                        Monthly
                      </label>
                    </div>
                  </div>

                  <input
                    type="text"
                    className="form-input full-width"
                    placeholder="Qualifications"
                    value={personalDetails.qualification}
                    onChange={(e) =>
                      setPersonalDetails({
                        ...personalDetails,
                        qualification: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </>
          )}

          {/* Step 2: Employee Details */}
          {currentStep === 2 && (
            <>
              <h2 className="section-title">Employee Details</h2>
              <div className="form-content">
                <div className="form-row">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="EPF No"
                    value={employeeDetails.epf_no}
                    onChange={(e) =>
                      setEmployeeDetails({
                        ...employeeDetails,
                        epf_no: e.target.value,
                      })
                    }
                  />
                  <DatePicker
                    className="form-input"
                    placeholderText="Join Date"
                    selected={
                      employeeDetails.join_date
                        ? new Date(employeeDetails.join_date)
                        : null
                    }
                    onChange={(date) =>
                      setEmployeeDetails({
                        ...employeeDetails,
                        join_date: date,
                      })
                    }
                  />
                </div>

                <div className="form-row">
                  <DatePicker
                    className="form-input"
                    placeholderText="Resign Date"
                    selected={
                      employeeDetails.resign_date
                        ? new Date(employeeDetails.resign_date)
                        : null
                    }
                    onChange={(date) =>
                      setEmployeeDetails({
                        ...employeeDetails,
                        resign_date: date,
                      })
                    }
                  />
                  <select
                    className="form-input"
                    value={employeeDetails.department}
                    onChange={(e) =>
                      setEmployeeDetails({
                        ...employeeDetails,
                        department: e.target.value,
                      })
                    }
                  >
                    <option value="">Department</option>
                    <option value="engineering">Engineering</option>
                    <option value="design">Design</option>
                    <option value="marketing">Marketing</option>
                    <option value="sales">Sales</option>
                    <option value="hr">Human Resources</option>
                    <option value="finance">Finance</option>
                    <option value="operations">Operations</option>
                  </select>
                </div>

                <div className="form-row">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Bank"
                    value={employeeDetails.bank}
                    onChange={(e) =>
                      setEmployeeDetails({
                        ...employeeDetails,
                        bank: e.target.value,
                      })
                    }
                  />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Branch"
                    value={employeeDetails.branch}
                    onChange={(e) =>
                      setEmployeeDetails({
                        ...employeeDetails,
                        branch: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-row">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Account No"
                    value={employeeDetails.account_number}
                    onChange={(e) =>
                      setEmployeeDetails({
                        ...employeeDetails,
                        account_number: e.target.value,
                      })
                    }
                  />
                  <div></div>
                </div>

                <textarea
                  className="form-input form-textarea full-width"
                  placeholder="Remarks"
                  rows="4"
                  value={employeeDetails.remarks}
                  onChange={(e) =>
                    setEmployeeDetails({
                      ...employeeDetails,
                      remarks: e.target.value,
                    })
                  }
                ></textarea>
              </div>
            </>
          )}

          {/* Step 3: Compensation */}
          {currentStep === 3 && (
            <>
              <h2 className="section-title">Compensation</h2>
              <div className="form-content">
                <div className="form-row">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Basic Salary"
                    value={compensation.basic_salary || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        basic_salary: newValue,
                      });
                    }}
                  />
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Budget Allowance"
                    value={compensation.budget_allowance || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        budget_allowance: newValue,
                      });
                    }}
                  />
                </div>

                <div className="form-row">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Service Incentive"
                    value={compensation.service_incentive || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        service_incentive: newValue,
                      });
                    }}
                  />
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Special Incentive"
                    value={compensation.special_incentive || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        special_incentive: newValue,
                      });
                    }}
                  />
                </div>

                <div className="form-row">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Grand Incentive"
                    value={compensation.grand_incentive || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        grand_incentive: newValue,
                      });
                    }}
                  />
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Transportation Fee"
                    value={compensation.transport_fee || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        transport_fee: newValue,
                      });
                    }}
                  />
                </div>

                <div className="form-row">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Attendance Bonus"
                    value={compensation.attendance_bonus || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        attendance_bonus: newValue,
                      });
                    }}
                  />
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Adjustment"
                    value={compensation.adjustment || ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;

                      const newValue =
                        inputValue === "" ? 0 : Number(inputValue);

                      setCompensation({
                        ...compensation,
                        adjustment: newValue,
                      });
                    }}
                  />
                </div>

                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={compensation.ot_allowed}
                      onChange={(e) =>
                        setCompensation({
                          ...compensation,
                          ot_allowed: e.target.checked,
                        })
                      }
                    />
                    <span className="checkbox-custom"></span>
                    OT Allowed
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={compensation.late_allowed}
                      onChange={(e) =>
                        setCompensation({
                          ...compensation,
                          late_allowed: e.target.checked,
                        })
                      }
                    />
                    <span className="checkbox-custom"></span>
                    Late Allowed
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={compensation.epfEtfAllowed}
                      onChange={(e) =>
                        setCompensation({
                          ...compensation,
                          epfEtfAllowed: e.target.checked,
                        })
                      }
                    />
                    <span className="checkbox-custom"></span>
                    EPF/ETF Allowed
                  </label>
                </div>
              </div>
            </>
          )}

          {/* Step 4: Dynamic Incentives */}
          {currentStep === 4 && (
            <>
              <h2 className="section-title">Learning & Dynamic Incentives</h2>
              <div className="incentives-container">
                <button
                  type="button"
                  className="add-incentive-btn"
                  onClick={() => setShowIncentiveModal(true)}
                >
                  <span className="add-icon">+</span> Add Incentive
                </button>

                <div className="incentives-list">
                  {dynamicIncentives.length === 0 ? (
                    <div className="empty-state">
                      <span className="empty-icon">📊</span>
                      <p>
                        No incentives added yet. Click "Add Incentive" to create
                        one.
                      </p>
                    </div>
                  ) : (
                    dynamicIncentives.map((incentive) => (
                      <div key={incentive.id} className="incentive-card">
                        <div className="incentive-info">
                          <h3 className="incentive-title">{incentive.title}</h3>
                          <p className="incentive-amount">
                            Rs. {parseFloat(incentive.amount).toLocaleString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => handleDeleteIncentive(incentive.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}

          {/* Modal */}
          {showIncentiveModal && (
            <div
              className="modal-overlay"
              onClick={() => setShowIncentiveModal(false)}
            >
              <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="modal-title">Add New Incentive</h3>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Incentive Title"
                  value={incentiveTitle}
                  onChange={(e) => setIncentiveTitle(e.target.value)}
                />
                <input
                  type="number"
                  className="form-input"
                  placeholder="Amount"
                  value={incentiveAmount}
                  onChange={(e) => setIncentiveAmount(e.target.value)}
                />
                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-cancel"
                    onClick={() => setShowIncentiveModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={handleAddIncentive}
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="form-actions">
            {errorMessage && (
              <p
                className="error-message"
                style={{ color: "red", marginBottom: "10px" }}
              >
                {errorMessage}
              </p>
            )}

            <button
              type="button"
              className="btn btn-cancel"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <div className="btn-group">
              {currentStep > 1 && (
                <button
                  type="button"
                  className="btn btn-back"
                  onClick={handleBack}
                >
                  Back
                </button>
              )}
              {currentStep < 4 ? (
                <button
                  type="button"
                  className="btn btn-next"
                  onClick={handleNext}
                >
                  Next Page
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-submit"
                  onClick={handleSubmit}
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteEmployeeForm;
