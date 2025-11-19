import { addUser } from "../services/userService";
import { useState, useEffect } from "react";

export default function Signup() {
     const [formData, setFormData] = useState({ email: "", firstName: "", lastName: "" });
     const [formSubmitted, setFormSubmitted] = useState(false);

     const handleSubmit = (e) => {
          e.preventDefault();
          console.log("You submitted your data:", formData);
          addUser(formData);
          setFormSubmitted(true);
          setFormData({ email: "", firstName: "", lastName: "" });
     };

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData((prevFormData) => ({
               ...prevFormData,
               [name]: value,
          }));
     };

     useEffect(() => {
          if (formSubmitted) {
               const timer = setTimeout(() => {
                    setFormSubmitted(false);
               }, 10000);

               return () => clearTimeout(timer);
          }
     }, [formSubmitted]);

     return (
          <div className="content-box">
               <h1>Registration Portal</h1>
               <p>Hi, please add email, first and last name and press submit to sign up!</p>
               <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email:</label>
                    <input
                         id="email"
                         type="email"
                         name="email"
                         value={formData.email}
                         onChange={handleChange}
                         autoComplete="email"
                    />
                    <label htmlFor="firstName">First Name:</label>
                    <input
                         id="firstName"
                         type="text"
                         name="firstName"
                         value={formData.firstName}
                         onChange={handleChange}
                    />
                    <label htmlFor="lastName">Last Name:</label>
                    <input
                         id="lastName"
                         type="text"
                         name="lastName"
                         value={formData.lastName}
                         onChange={handleChange}
                    />
                    <button
                         className="submit-button"
                         type="submit">
                         Submit
                    </button>
               </form>
               {formSubmitted === true ? <p className="submit-success-message">🎉 Your information has been successfully submitted!</p> : null}
          </div>
     );
}
