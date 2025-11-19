import "./App.css";
import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Admin from "./components/Admin";
import Search from "./components/Search";

function App() {
     return (
          <div className="App">
               <Routes>
                    <Route
                         element={<RootLayout />}
                         path="/">
                         <Route
                              index
                              element={<Home />}></Route>
                         <Route
                              path="/signup"
                              element={<Signup />}></Route>
                         <Route
                              path="/admin"
                              element={<Admin />}></Route>
                         <Route
                              path="/search"
                              element={<Search />}></Route>
                    </Route>
               </Routes>
          </div>
     );
}

export default App;
