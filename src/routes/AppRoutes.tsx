import LoginPage from "../pages/Login/LoginPage";
import MainLayout from "../layouts/MainLayout";
import { Routes, Route } from "react-router-dom";
import UserListPage from "../pages/UserList/UserListPage";
import UserDetailPage from "../pages/UserDetail/UserDetailPage";

const AppRoutes = () => {
  return (
    <Routes>

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/"
        element={
          <MainLayout>
            <UserListPage />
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