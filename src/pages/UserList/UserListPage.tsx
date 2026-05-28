import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Search } from "lucide-react";
import { users } from "../../data/users";

const UserListPage = ({ search: navSearch = "" }: { search?: string }) => {
  const [localSearch, setLocalSearch] = useState("");
  const search = navSearch || localSearch;
  const [aiSuggestion, setAiSuggestion] = useState("");
  

  const [loading] =
  useState(false);


  const [currentPage, setCurrentPage] =
    useState(1);

  const [sortType, setSortType] =
    useState("default");

  const [darkMode, setDarkMode] =
    useState(false);

  const [userData, setUserData] =
  useState(() => {

    const savedUsers =
      localStorage.getItem("users");

    return savedUsers
      ? JSON.parse(savedUsers)
      : users;
  });

 const [showModal, setShowModal] =
useState(false);
const [date, setDate] =
  useState(new Date());

  const [newUser, setNewUser] = useState<{
  name: string;
  email: string;
  appointments: number;
  status: string;
}>({
  name: "",
  email: "",
  appointments: 0,
  status: "Active",
});
const [message, setMessage] =
  useState("");
const [editUser, setEditUser] =
  useState<any>(null);
useEffect(() => {

  localStorage.setItem(
    "users",
    JSON.stringify(userData)
  );

}, [userData]);
const chartData = [
  {
    month: "Jan",
    users: 40,
  },
  {
    month: "Feb",
    users: 65,
  },
  {
    month: "Mar",
    users: 80,
  },
  {
    month: "Apr",
    users: 55,
  },
  {
    month: "May",
    users: 90,
  },
]
const filteredUsers = userData.filter(
(user: any) =>

user.name
.toLowerCase()
.includes(search.toLowerCase())

||

user.role
.toLowerCase()
.includes(search.toLowerCase())

||

user.status
.toLowerCase()
.includes(search.toLowerCase())

);

  const sortedUsers = [...filteredUsers].sort(
    (a, b) => {

      if (sortType === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortType === "appointments") {
        return b.appointments - a.appointments;
      }

      return 0;
    }
  );

  const finalUsers =
    sortType === "default"
      ? filteredUsers
      : sortedUsers;

  const usersPerPage = 2;

  const lastIndex =
    currentPage * usersPerPage;

  const firstIndex =
    lastIndex - usersPerPage;

  const currentUsers =
    finalUsers.slice(
      firstIndex,
      lastIndex
    );

  const totalPages = Math.ceil(
finalUsers.length / usersPerPage
);


if (loading) {
  return (
    <div className="flex items-center justify-center min-h-screen text-2xl font-bold">
      <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
  return (
  <>
  {message && (
    <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-xl shadow-xl z-50">
      {message}
    </div>
  )}
 <div
  className={`p-6 min-h-screen transition-all duration-300 ${
    darkMode
      ? "bg-[#0f172a] text-white"
      : "bg-gray-100 text-black"
  }`}
>

  <div className="flex justify-end mb-6">
    <button
      onClick={() => setDarkMode(!darkMode)}
      className={`px-5 py-2 rounded-xl font-semibold shadow-md transition-all duration-300 ${
        darkMode
          ? "bg-yellow-400 text-black hover:bg-yellow-300"
          : "bg-black text-white hover:bg-gray-800"
      }`}
    >
      {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  </div> 
      <h1 className="text-3xl font-bold mb-6">
        User Management
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

  <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white backdrop-blur-lg shadow-2xl rounded-xl p-6">
    <h2 className="text-lg font-medium">
      Total Revenue
    </h2>

    <p className="text-3xl font-bold mt-2">
      <span className="animate-pulse">
  ₹1,25,000
</span>
    </p>
  </div>

  <div className="bg-gradient-to-r from-green-500 to-green-700 text-white backdrop-blur-lg shadow-2xl rounded-xl p-6">
    <p className="text-3xl font-bold mt-2">
  {
    userData.filter(
      (user : any) => user.status === "Active"
    ).length
  }
</p>

    <p className="text-3xl font-bold mt-2">
     <span className="animate-pulse">
  85
</span> 
    </p>
  </div>

  <div className="bg-gradient-to-r from-purple-500 to-purple-700 text-white backdrop-blur-lg shadow-2xl rounded-xl p-6">
    <h2 className="text-lg font-medium">
      Monthly Growth
    </h2>

    <p className="text-3xl font-bold mt-2">
      <span className="animate-pulse">
      +18%
      </span>
    </p>
  </div>

</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white shadow-md rounded-xl p-5 hover:scale-105 hover:shadow-2xl transition-all duration-300">
          <h2 className="text-gray-500">Total Users</h2>
          <p className="text-2xl font-bold">
  {userData.length}
</p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5 hover:scale-105 hover:shadow-2xl transition-all duration-300">
          <h2 className="text-gray-500">Prime Users</h2>
          <p className="text-2xl font-bold">
  {
    userData.filter(
      (user : any) => user.role === "Patient"
    ).length
  }
</p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-gray-500">Non Prime Users</h2>
    <p className="text-2xl font-bold">
  {
    userData.filter(
      (user : any) => user.role !== "Patient"
    ).length
  }
</p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-gray-500">Family Members</h2>
          <p className="text-2xl font-bold">220</p>
        </div>
      </div>

      {/* Search + Button */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
      <div className="relative">
  <Search
  className="absolute left-3 top-3 text-gray-400"
  size={18}
/>
<input
  type="text"
  placeholder="Search user..."
  value={localSearch}
  onChange={(e) => setLocalSearch(e.target.value)}
  className={`px-4 py-3 rounded-2xl border backdrop-blur-md shadow-lg w-full md:w-80 transition-all duration-300 ${
    darkMode
      ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
      : "bg-white text-black"
  }`}
/>


<select
  value={sortType}
  onChange={(e) =>
    setSortType(e.target.value)
  }
 className={`px-4 py-3 rounded-2xl border shadow-lg transition-all duration-300 ${
  darkMode
    ? "bg-gray-800 border-gray-700 text-white"
    : "bg-white text-black"
}`} 
>

  <option value="default">
    Default
  </option>

  <option value="name">
    Sort by Name
  </option>

  <option value="appointments">
    Sort by Appointments
  </option>

</select>

 <button
  onClick={() => alert("Upgrade to Prime coming soon! 🚀")}
  className="bg-yellow-500 text-white px-4 py-2 rounded-xl mr-2"
>
  Upgrade to Prime
</button>

<button
  onClick={() => setShowModal(true)}
  className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition-all"
>
  Add User
</button>
<button
 onClick={() => {
    if (!localSearch) return;
    const result = userData.filter((user: any) =>
      user.name.toLowerCase().includes(localSearch.toLowerCase()) ||
      user.role.toLowerCase().includes(localSearch.toLowerCase()) ||
      user.status.toLowerCase().includes(localSearch.toLowerCase())
    );
    if (result.length > 0) {
      setAiSuggestion(
        `Mila: ${result.map((u: any) => u.name).join(", ")}`
      );
    } else {
      setAiSuggestion("Koi user nahi mila!");
    }
  }}
  className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition-all"
>
  🤖 AI Search
</button>

{aiSuggestion && (
  <div className="mt-2 p-3 bg-purple-50 rounded-xl text-purple-700 text-sm">
    <strong>AI Result:</strong> {aiSuggestion}
  </div>
)}
      </div>
      </div>
      <div

   className={`rounded-xl shadow-md p-6 mb-6 hover:scale-105 transition-all duration-300 ${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  } rounded-xl shadow-md p-6 mb-6`}
>

  <h2 className="text-2xl font-bold mb-4">
    Recent Activity
  </h2>

  <div className="space-y-4">

    <div className="flex justify-between items-center border-b pb-3">
      <div>
        <p className="font-medium">
          Rahul Sharma booked an appointment
        </p>

        <p className="text-sm text-gray-500">
          2 hours ago
        </p>
      </div>

      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
        Completed
      </span>
    </div>

    <div className="flex justify-between items-center border-b pb-3">
      <div>
        <p className="font-medium">
          Priya Singh upgraded to Prime
        </p>

        <p className="text-sm text-gray-500">
          5 hours ago
        </p>
      </div>

      <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
        Premium
      </span>
    </div>

    <div className="flex justify-between items-center">
      <div>
        <p className="font-medium">
          Aman Verma payment pending
        </p>

        <p className="text-sm text-gray-500">
          Yesterday
        </p>
      </div>

      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
        Pending
      </span>
    </div>

  </div>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

<div
  className={`${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  } rounded-xl shadow-md p-10 text-center mb-6`}
>
    <h2 className="text-gray-500">
      Pending Payments
    </h2>

    <p className="text-3xl font-bold mt-2 text-red-500">
      {
 users.filter(
    (user) => user.status === "Inactive"
  ).length
}
    </p>
  </div>
  <div
  className={`${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  } rounded-xl shadow-md p-10 text-center mb-6`}
>
    <h2 className="text-2xl font-bold text-gray-700">
      Completed Orders
    </h2>

    <p className="text-3xl font-bold mt-2 text-green-500">
      <span className="animate-pulse">
  320
</span>
    </p>
  </div>

<div
  className={`${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  } rounded-xl shadow-md p-6`}
>
    <h2 className="text-gray-500">
      New Registrations
    </h2>

    <p className="text-3xl font-bold mt-2 text-blue-500">
       <span className="animate-pulse">
    24
  </span>
    </p>
  </div>

</div>
{userData.length === 0 && (
<div
  className={`${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  } rounded-xl shadow-md p-10 text-center mb-6`}
>

    <h2 className="text-2xl font-bold text-gray-700">
      No Users Available
    </h2>

    <p className="text-gray-500 mt-2">
      Add new users to get started.
    </p>

  </div>
)}
<div
  className={`rounded-2xl shadow-xl p-6 mb-8 ${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  }`}
>
  <h2 className="text-2xl font-bold mb-6">
    User Analytics
  </h2>

  <div className="w-full h-[350px]">

    <ResponsiveContainer
      width="100%"
      height="100%"
    >

      <BarChart data={chartData}>

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Bar
  dataKey="users"
  fill="#3b82f6"
  radius={[10, 10, 0, 0]}
/>


      </BarChart>

    </ResponsiveContainer>

  </div>
</div>
<div
  className={`rounded-2xl shadow-xl p-6 mb-8 ${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  }`}
>

  <h2 className="text-2xl font-bold mb-6">
    Calendar
  </h2>

  <Calendar
  onChange={(value) =>
    setDate(value as Date)
  }
  value={date}
/>
</div>

      {/* User Table */}
      <div>
      <div
  className={`shadow-md rounded-xl overflow-x-auto ${
    darkMode
      ? "bg-gray-900"
      : "bg-white"
  }`}
>
        <table className={`w-full ${
  darkMode
    ? "bg-gray-900 text-white"
    : "bg-white text-black"
}`}
>          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Role</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Joined</th>
              <th className="text-left p-4">Appointments</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>

       <tbody>
        {currentUsers.length === 0 ? (
            <tr>
    <td
      colSpan={6}
      className="text-center py-10 text-gray-500"
    >
      No users found
    </td>
  </tr>

) : (

 
currentUsers.map((user: any) => (
 <tr
 key={user.id}
  className={`border-b ${
    darkMode
      ? "border-gray-700 hover:bg-gray-800"
      : "hover:bg-gray-50"
  }`}
>
        <td className="p-4">{user.name}</td>

        <td className="p-4">{user.role}</td>

        <td className="p-4">


<span
  className={`px-3 py-1 rounded-full text-sm font-medium ${
    user.status === "Active"
      ? "bg-green-100 text-green-600"
      : "bg-red-100 text-red-600"
  }`}
>
  {user.status}
</span>

</td>
<td className="p-4">{user.joined}</td>

<td className="p-4">
  {user.appointments}
</td>
<td className="p-4 flex gap-3 items-center">
  <Link
    to={`/users/${user.id}`}
    className="text-blue-600 font-medium"
  >
    View
  </Link>
  <button
    onClick={() => {
      setEditUser(user);
      setNewUser({
        name: user.name,
        email: user.email,
        appointments: user.appointments,
        status: user.status,
      });
      setShowModal(true);
    }}
    className="text-green-500 hover:text-green-700 font-semibold"
  >
    Edit
  </button>
  <button
    onClick={() => {
      setUserData(
        userData.filter((u: any) => u.id !== user.id)
      );
      setMessage("User Deleted!");
      setTimeout(() => setMessage(""), 3000);
    }}
    className="text-red-500 hover:text-red-700 font-semibold"
  >
    Delete
  </button>
</td>
</tr>
 ))
)}  
</tbody>
</table>
   {totalPages > 1 && (
  <div className="flex justify-center items-center gap-4 mt-6">

    <button
      disabled={currentPage === 1}
      onClick={() =>
        setCurrentPage((prev) =>
          prev > 1 ? prev - 1 : prev
        )
      }
      className="bg-black text-white px-5 py-2 rounded-lg disabled:opacity-50"
    >
      Prev
    </button>

    <div className="flex gap-2">
      {Array.from(
        { length: totalPages },
        (_, index) => (
          <button
            key={index}
            onClick={() =>
              setCurrentPage(index + 1)
            }
            className={`px-4 py-2 rounded-lg ${
              currentPage === index + 1
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            {index + 1}
          </button>
        )
      )}
    </div>

    <span
      className={`font-medium ${
        darkMode
          ? "text-white"
          : "text-black"
      }`}
    >
      Page {currentPage} of {totalPages}
    </span>

    <button
      disabled={currentPage === totalPages}
      onClick={() =>
        setCurrentPage((prev) =>
          prev < totalPages ? prev + 1 : prev
        )
      }
     className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition-all"
    >
      Next
    </button>

  </div>
)}
       </div>
       </div>
      
       {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

          <div
            className={`w-full max-w-md p-6 rounded-2xl shadow-2xl ${
              darkMode
                ? "bg-gray-900 text-white"
                : "bg-white text-black"
            }`}
          >

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {editUser ? "Edit User" : "Add New User"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">

              <input
  type="text"
  placeholder="Full Name"
  value={newUser.name}
  onChange={(e) =>
    setNewUser({
      ...newUser,
      name: e.target.value,
    })
  }
  className={`w-full border px-4 py-3 rounded-xl ${
    darkMode
      ? "bg-gray-800 border-gray-700 text-white"
      : "bg-white"
  }`}
/>

              <input
  type="email"
  placeholder="Email Address"
  value={newUser.email}
  onChange={(e) =>
    setNewUser({
      ...newUser,
      email: e.target.value,
    })
  }
  className={`w-full border px-4 py-3 rounded-xl ${
    darkMode
      ? "bg-gray-800 border-gray-700 text-white"
      : "bg-white"
  }`}
/>

       <input
  type="number"
  placeholder="Appointments"
  value={newUser.appointments}
  onChange={(e) =>
    setNewUser({
      ...newUser,
      appointments: Number(e.target.value),
    })
  }
  className={`w-full border px-4 py-3 rounded-xl ${
    darkMode
      ? "bg-gray-800 border-gray-700 text-white"
      : "bg-white"
  }`}
/>       

 <select
  value={newUser.status}
  onChange={(e) =>
    setNewUser({
      ...newUser,
      status: e.target.value,
    })
  }
  className={`w-full border px-4 py-3 rounded-xl ${
    darkMode
      ? "bg-gray-800 border-gray-700 text-white"
      : "bg-white"
  }`}
>
  <option>Active</option>
  <option>Inactive</option>

</select>

<button
 onClick={() => {
  if (editUser) {
    // Edit mode
    setUserData((prev :any) =>
      prev.map((u : any) =>
        u.id === editUser.id
          ? {
              ...u,
              name: newUser.name,
              email: newUser.email,
              appointments: Number(newUser.appointments),
              status: newUser.status,
            }
          : u
      )
    );
    setEditUser(null);
  } else {
    // Add mode
    const user = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      role: "Patient",
      appointments: Number(newUser.appointments),
      status: newUser.status,
      joined: "26 May 2026",
    };
    setUserData((prev :any) => [
      ...prev, 
    user,]);
  }

  setShowModal(false);
  setMessage("User Saved Successfully!");

setTimeout(() => {
  setMessage("");
}, 3000);
  setNewUser({
    name: "",
    email: "",
    appointments: 0,
    status: "Active",
  });
 }}
  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all"
>
  {editUser ? "Update User" : "Save User"}
</button>

</div>

</div>

</div>
)}
</div>
</>

);
};

export default UserListPage;