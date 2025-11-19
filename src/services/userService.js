import axios from "axios";
export const getAllUsers = async () => {
     try {
          const response = await axios.get("http://localhost:3000/users");
          return response.data;
     } catch (error) {
          console.error("Error fetching data:", error);
          throw error;
     }
};

export const addUser = async (userData) => {
     try {
          const response = await axios.post("http://localhost:3000/users", userData);
          return response.data;
     } catch (error) {
          console.error("Error fetching data:", error);
          throw error;
     }
};

export const findUser = async (id) => {
     try {
          const response = await axios.get(`http://localhost:3000/users/${id}`);
          return response.data;
     } catch (error) {
          console.error("Error fetching data:", error);
          throw error;
     }
};
