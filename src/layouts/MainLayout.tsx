import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import {
  Link,
  useLocation,
} from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  UsersRound,
} from "lucide-react";
const MainLayout = ({
  children,
  onSearch,
}: {
  children: React.ReactNode;
  onSearch?: (val: string) => void;
}) => {
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const [showProfile, setShowProfile] =
  useState(false);
  const [showNotification, setShowNotification] =
  useState(false);
  const [search, setSearch] =
  useState("");

  return (
    <div className="flex min-h-screen transition-all duration-500">
        <div className="md:hidden bg-black text-white p-4 flex justify-between items-center">

  <h1 className="text-xl font-bold">
    Jiva Admin
  </h1>

  <button className="text-2xl">
    ☰
  </button>

</div>

      {/* Sidebar */}
     <div
  className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-black text-white p-6 z-50 transition-transform duration-300 ${ 
    open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
  }`}
>
        <h1 className="text-2xl font-bold mb-8">
          Jiva Admin
        </h1>
        <div className="mb-8">

  <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center text-2xl font-bold">
    D
  </div>

  <h2 className="mt-4 text-lg font-semibold">
    Deepu Gupta
  </h2>

  <p className="text-sm text-gray-400">
    Admin
  </p>

</div>

        <ul className="space-y-4">
<li>
  <Link
    to="/"
    className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
      location.pathname === "/"
        ? "bg-white text-black"
        : "hover:text-gray-300 hover:translate-x-1 transition duration-200"
    }`}
  >
    <LayoutDashboard size={18} />
    Dashboard
  </Link>
</li>

<li>
  <Link
    to="/users"
    onClick={() => {

      alert("Users Page 😎");

    }}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
      location.pathname.includes("/users")
        ? "bg-white text-black"
        : "hover:text-gray-300 hover:translate-x-1 transition duration-200"
    }`}
  >
    <Users size={18} />
    Users
  </Link>
</li>
  

<li>
  <Link
    to="/orders"
    onClick={() => {

      alert("Orders Page 😎");

    }}
    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:text-gray-300 hover:translate-x-1 transition duration-200"
  >
    <ShoppingCart size={18} />
    Orders
  </Link>
</li>

 <li>
  <Link
    to="/family"
    onClick={() => {

      alert("Family Members Page 😎");

    }}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
  location.pathname.includes("/family")
    ? "bg-white text-black"
    : "hover:text-gray-300 hover:translate-x-1 transition duration-200"
}`}
  >
    <UsersRound size={18} />
    Family Members
  </Link>
</li>
        </ul>
        <button
onClick={async () => {

await signOut(auth);

window.location.href = "/login";

}}

className="mt-10 w-full bg-white text-black py-2 rounded-lg font-medium hover:bg-gray-200 transition"
>

Logout

</button>
      </div>
      <button
  onClick={() => setOpen(!open)}
  className="md:hidden fixed top-4 left-4 z-50 bg-black text-white px-3 py-2 rounded-lg"
>
  ☰
</button>

      {/* Main Content */}
      <div className="flex-1 transition-all duration-500">
        <div className="flex justify-between items-center mb-6">

  <h1 className="text-2xl font-bold">
    Dashboard Overview
  </h1>

  <div className="flex items-center gap-4">
    <div className="relative">

  <button
    onClick={() =>
      setShowNotification(!showNotification)
    }
    className="relative"
  >

    <span className="text-2xl">
      🔔
    </span>

    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
      3
    </span>

  </button>
  {showNotification && (
    <div className="absolute right-0 mt-3 w-72 bg-white shadow-2xl rounded-xl p-4 z-50">

      <h3 className="font-bold mb-3">
        Notifications
      </h3>

      <div className="space-y-3 text-sm">

        <p className="border-b pb-2">
          Rahul booked appointment
        </p>

        <p className="border-b pb-2">
          New user registered
        </p>

        <p>
          Payment completed
        </p>

      </div>

    </div>
  )}

</div>

  

  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
    3
  </span>



    <input
  type="text"
  placeholder="Search..."
  value={search}

  onChange={(e) => {
  setSearch(e.target.value);
  if (onSearch) onSearch(e.target.value);
}}


  className="border px-4 py-2 rounded-lg"
/>
<div className="relative">

  <img
    src="https://i.pravatar.cc/40"
    alt="profile"
    onClick={() =>
      setShowProfile(!showProfile)
    }
    className="w-10 h-10 rounded-full cursor-pointer border-2 border-white"
  />

  {showProfile && (
 <div className="absolute right-0 mt-3 w-44 bg-white shadow-2xl rounded-xl p-2 z-50">

  <button
    onClick={() => {

      alert("Profile Page Coming Soon 😎");

    }}
    className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg"
  >
    My Profile
  </button>

  <button
    onClick={() => {

      alert("Settings Coming Soon 😎");

    }}
    className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg"
  >
    Settings
  </button>

  <button
    onClick={async () => {

      await signOut(auth);

      window.location.href = "/login";

    }}
    className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg"
  >
    Logout
  </button>

</div>
  )}

</div>


  </div>

</div>
        {children}
        <footer className="mt-10 text-center text-gray-500 text-sm pb-4">
  © 2026 Jiva Health Dashboard. All rights reserved.
</footer>
      </div>

    </div>
  );
};

export default MainLayout;