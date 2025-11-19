import { getAllUsers } from "../services/userService";
import { useEffect, useState } from "react";

export default function Admin() {
     const [users, setUsers] = useState([]);
     useEffect(() => {
          const fetchUsers = async () => {
               try {
                    const allUsers = await getAllUsers();
                    setUsers(allUsers);
               } catch (err) {
                    console.log(err.message);
               }
          };
          fetchUsers();
     }, []);

     return (
          <div className="content-box">
               <h1>Admin</h1>
               <p>List of all users: </p>
               <div className="user-container">
                    {users.map((user) => {
                         return (
                              <div
                                   className="user-card"
                                   key={user.id}>
                                   <p className="user-name">
                                        Name: {user.firstName} {user.lastName}
                                   </p>
                                   <p className="user-email">Email: {user.email}</p>
                                   <p className="user-state">Status: {user.state}</p>
                              </div>
                         );
                    })}
               </div>
          </div>
     );
}
