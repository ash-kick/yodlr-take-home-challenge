import { useState, useEffect } from "react";
import { findUser } from "../services/userService";

export default function Search() {
     const [formData, setFormData] = useState({ id: "" });
     const [foundUser, setFoundUser] = useState();
     const [searchError, setSearchError] = useState();

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData({ [name]: value });
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          setSearchError();
          try {
               setFoundUser(await findUser(formData.id));
          } catch (error) {
               setSearchError(error);
          }
          setFormData({ id: "" });
     };

     return (
          <div className="content-box">
               <h1 className="search-header">User Lookup</h1>
               <form onSubmit={handleSubmit}>
                    <label htmlFor="search">Search by id:</label>
                    <input
                         id="search"
                         type="text"
                         name="id"
                         value={formData.id}
                         onChange={handleChange}
                    />
                    <button
                         className="submit-button"
                         type="submit">
                         Search
                    </button>
               </form>
               {foundUser && !searchError ? (
                    <div className="found-user-content">
                         <h3>User found by id:</h3>
                         <div
                              className="user-card-search"
                              key={foundUser.id}>
                              <p className="user-name">
                                   Name: {foundUser.firstName} {foundUser.lastName}
                              </p>
                              <p className="user-email">Email: {foundUser.email}</p>
                              <p className="user-state">Status: {foundUser.state}</p>
                         </div>
                    </div>
               ) : searchError ? (
                    <div>{searchError?.response?.data?.message || searchError?.message || "User not found"}</div>
               ) : null}
          </div>
     );
}
