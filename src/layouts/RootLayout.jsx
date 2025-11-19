import { Outlet, NavLink } from "react-router-dom";

export default function RootLayout() {
     return (
          <div className="root-layout">
               <header>
                    <nav>
                         <NavLink to="/">Home</NavLink>
                         <NavLink to="signup">Sign Up</NavLink>
                         <NavLink to="admin">Admin</NavLink>
                         <NavLink to="search">Search</NavLink>
                    </nav>
               </header>
               <main>
                    <Outlet />
               </main>
          </div>
     );
}
