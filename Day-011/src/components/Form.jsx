import React from 'react'
import { useForm } from "react-hook-form";
import "./Form.css"
const Form = () => {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const handleSub = async (data) => {

    await new Promise((resolve) => {
      setTimeout(resolve, 5000);
    });

    console.log("Submitting the form", data);
  };

  return (
    <form onSubmit={handleSubmit(handleSub)} className="form-container">

      <div className="form-group">
        <label className="form-label">First Name : </label>
        <input
          className="form-input"
          {...register("firstName", {
            required: true,
            minLength: 4,
          })}
          type="text"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Middle Name : </label>
        <input
          className="form-input"
          {...register("middleName")}
          type="text"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Last Name : </label>
        <input
          className="form-input"
          {...register("lastName")}
          type="text"
        />
      </div>

      <input
        className="form-button"
        type="Submit"
        disabled={isSubmitting}
        value={isSubmitting ? "Submitting..." : "Submit"}
      />

    </form>
  )
}

export default Form