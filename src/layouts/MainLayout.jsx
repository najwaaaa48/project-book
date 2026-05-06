import { Outlet } from "react-router-dom";
import ScrollToTop from "../components/ScrollToTop";

export default function MainLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <div style={{ 
        flex: 1,
      }}>
        <div className="" style={{ flex: 1 }}>
          <Outlet />
        </div>
      </div>
      
      {/* <Footers /> */}
    </div>
  );
}