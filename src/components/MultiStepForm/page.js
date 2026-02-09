"use client";
import { Inder } from "next/font/google";
import { useState } from "react";
import FormInput from "./forminput";
import SuccessForm from "./successform";

const MultiStepForm = () => {
  const data = [
    {
      id: "name",
      label: "Name",
      inputType: "text",
      buttonName: "Next",
      placeholder: "Your Name...",
    },
    {
      id: "email",
      label: "Email",
      inputType: "email",
      buttonName: "Next",
      placeholder: "Your Email...",
    },
    {
      id: "dob",
      label: "D.O.B",
      inputType: "date",
      buttonName: "Next",
      placeholder: "",
    },
    {
      id: "password",
      label: "Pasword",
      inputType: "password",
      buttonName: "Submit",
      placeholder: "Your Password...",
    },
  ];

  const [index, setIndex] = useState(0);
  const [forms, setForms] = useState(data);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dob: "",
    password: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (index === forms.length - 1) {
      setIsSubmitted(true);
    } else {
      setIndex((idx) => idx + 1);
    }
  };

  const handleBack = (e) => {
    e.preventDefault();
    setIndex((idx) => idx - 1);
  };

  const handleInputChange = (e) => {
    const id = e.target.id;
    const val = e.target.value;
    const copyFormData = { ...formData };
    copyFormData[id] = val;
    setFormData(copyFormData);
  };
  console.log("Form data ->", formData);
  return (
    <div className=" min-h-screen flex flex-col items-center justify-center text-center gap-6">
      <h1 className="text-6xl font-bold">Multi Step Form</h1>
      <div className=" bg-gray-300 w-[50vh] p-6">
        {!isSubmitted ? (
          <FormInput
            handleSubmit={handleSubmit}
            handleBack={handleBack}
            handleInputChange={handleInputChange}
            forms={forms}
            formData={formData}
            index={index}
          />
        ) : (
          <SuccessForm formData={formData} />
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
