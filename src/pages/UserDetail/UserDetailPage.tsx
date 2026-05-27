import { Link, useParams } from "react-router-dom";
import { users } from "../../data/users";

const UserDetailPage = () => {
  const { id } = useParams();

  const user = users.find(
    (u) => u.id === Number(id)
  );

  if (!user) {
    return (
      <div className="p-6">
        User not found
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <Link
        to="/"
        className="inline-block mb-6 text-blue-600 font-medium"
      >
        ← Back to Users
      </Link>

      {/* User Info */}
      <div className="bg-white rounded-xl shadow-md p-6">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold">
              {user.name}
            </h1>

            <p className="text-gray-500 mt-1">
              {user.role} • ID: #{user.id}
            </p>
          </div>

          <button className="bg-black text-white px-5 py-2 rounded-lg">
            Upgrade to Prime
          </button>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">

          <div className="bg-gray-100 rounded-xl p-4">
            <h2 className="text-gray-500">
              Appointments
            </h2>

            <p className="text-2xl font-bold">
              {user.appointments}
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            <h2 className="text-gray-500">
              Status
            </h2>

            <p className="text-2xl font-bold">
              {user.status}
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            <h2 className="text-gray-500">
              Role
            </h2>

            <p className="text-2xl font-bold">
              {user.role}
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            <h2 className="text-gray-500">
              Joined
            </h2>

            <p className="text-2xl font-bold">
              {user.joined}
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            <h2 className="text-gray-500">
              Total Orders
            </h2>

            <p className="text-2xl font-bold">
              {user.orders}
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            <h2 className="text-gray-500">
              Total Spent
            </h2>

            <p className="text-2xl font-bold">
              ₹{user.spent}
            </p>
          </div>

        </div>
      </div>

      {/* Order History */}
      <div className="bg-white rounded-xl shadow-md p-6 mt-8">

        <h2 className="text-2xl font-bold mb-4">
          Order History
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-4">
                  Order ID
                </th>

                <th className="text-left p-4">
                  Product
                </th>

                <th className="text-left p-4">
                  Amount
                </th>

                <th className="text-left p-4">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-t">

                <td className="p-4">
                  #ORD1024
                </td>

                <td className="p-4">
                  Health Package
                </td>

                <td className="p-4">
                  ₹1200
                </td>

                <td className="p-4">
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                    Paid
                  </span>
                </td>

              </tr>

            </tbody>

          </table>

        </div>
      </div>

      {/* Family Members */}
      <div className="bg-white rounded-xl shadow-md p-6 mt-8">

        <h2 className="text-2xl font-bold mb-4">
          Family Members
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="border rounded-xl p-4">
            <h3 className="text-lg font-semibold">
              Riya Sharma
            </h3>

            <p className="text-gray-500">
              Daughter
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <h3 className="text-lg font-semibold">
              Sunita Sharma
            </h3>

            <p className="text-gray-500">
              Wife
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default UserDetailPage;