import React, { useState } from "react";
import errorIcon from "../assets/images/icon-error.svg";
import arrowIcon from "../assets/images/icon-arrow.svg";
import "./EmailForm.css";

const EmailForm = () => {
  const [email, setEmail] = useState("");
  const [isError, setIsError] = useState(false);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleSubmit = (e) => {
    e.preventDefault();
    // 1. Calcular si el email es inválido (cadena vacía o no cumple regex)
    const isEmailInvalid =
      email.trim() === "" || !emailRegex.test(email.trim()); // 2. Actualizar el estado isError de forma declarativa
    setIsError(isEmailInvalid); // 3. Si el email NO es inválido, procede con el éxito
    if (!isEmailInvalid) {
      alert("Thank you for subscribing!");
      setEmail("");
    }
  };
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (isError) {
      setIsError(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="input-container" noValidate>
      <input
        id="email-input"
        className={`input-email ${isError ? "error-state" : ""}`}
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={handleEmailChange}
      ></input>
      {isError && (
        <img
          id="error-icon"
          className="error-icon"
          src={errorIcon}
          alt="Error-icon"
        />
      )}
      <div className="button-container">
        <button id="submit-button" className="btn-submit" type="submit">
          <img src={arrowIcon} />
        </button>
      </div>
      {isError && (
        <p id="error-msg" className="error-msg">
          Please provide a valid email!
        </p>
      )}
    </form>
  );
};
export default EmailForm;
