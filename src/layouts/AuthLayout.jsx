import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthUser } from "../hooks/useAuthUser";

export default function AuthLayout() {
  const { isAuthenticated, isLoading } = useAuthUser();
  const location = useLocation();

  const isLogin    = location.pathname.includes("login");
  const isRegister = location.pathname.includes("register");

  if (isLoading) return null;
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="container-fluid p-0 vh-100 bg-success">
      <div className="row g-0 vh-100 overflow-hidden">
        <div className="col-lg-6 d-none d-lg-flex justify-content-center align-items-center bg-success position-relative">
          <div className="position-relative d-inline-block text-center">
            {(isLogin || isRegister) && (
              <h1 className="position-absolute top-0 start-50 translate-middle-x text-white fw-bold"
                style={{ fontSize: "2rem", marginTop: "-6rem" }}>
                {isLogin ? "MASUK" : "DAFTAR"}
              </h1>
            )}
            <img src="../assets/open-book.png" className="img-fluid"
              style={{ maxWidth: "300px" }} alt="illustration" />
          </div>
        </div>

        <div className="col-12 col-lg-6 bg-white d-flex flex-column vh-100 px-3 px-md-0"
          style={{ borderTopLeftRadius: "2.5rem", borderBottomLeftRadius: "2.5rem" }}>
          <div className="d-flex flex-column justify-content-center flex-grow-1 py-4">
            <div className="row justify-content-center">
              <div className="col-12 col-md-10 col-lg-10 col-xl-9">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}