import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-blue-600 p-4 text-white flex justify-between">
    <div className="font-bold text-xl"><Link to="/">YelpClone</Link></div>
    <div className="space-x-4">
      <Link to="/" className="hover:underline">Explore</Link>
      <Link to="/login" className="hover:underline">Login</Link>
      <Link to="/signup" className="hover:underline">Signup</Link>
    </div>
  </nav>
);

const Home = () => <div className="p-4"><h1>Explore / Search (public)</h1></div>;
const RestaurantDetail = () => <div className="p-4"><h1>Restaurant Details (public)</h1></div>;
const Login = () => <div className="p-4"><h1>User Login</h1></div>;
const Signup = () => <div className="p-4"><h1>User Signup</h1></div>;
const OwnerLogin = () => <div className="p-4"><h1>Owner Login</h1></div>;
const OwnerSignup = () => <div className="p-4"><h1>Owner Signup</h1></div>;
const Profile = () => <div className="p-4"><h1>User Profile (protected)</h1></div>;
const Preferences = () => <div className="p-4"><h1>User Preferences (protected)</h1></div>;
const AddRestaurant = () => <div className="p-4"><h1>Add Restaurant (protected)</h1></div>;

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/owner/login" element={<OwnerLogin />} />
            <Route path="/owner/signup" element={<OwnerSignup />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/preferences" element={<Preferences />} />
            <Route path="/add-restaurant" element={<AddRestaurant />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
