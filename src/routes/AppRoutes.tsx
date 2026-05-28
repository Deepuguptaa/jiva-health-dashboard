import LoginPage from "../pages/Login/LoginPage";
import MainLayout from "../layouts/MainLayout";
import { Routes, Route } from "react-router-dom";
import UserListPage from "../pages/UserList/UserListPage";
import UserDetailPage from "../pages/UserDetail/UserDetailPage";
import { useState } from "react";

const AppRoutes = () => {

  const [search, setSearch] = useState("");

  return (
    <Routes>

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/"
        element={
          <MainLayout onSearch={setSearch}>
            <UserListPage search={search} />
          </MainLayout>
        }
      />

      <Route
        path="/users/:id"
        element={
          <MainLayout>
            <UserDetailPage />
          </MainLayout>
        }
      />

    </Routes>
  );
};

export default AppRoutes;