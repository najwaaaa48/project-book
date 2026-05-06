import { Link } from "react-router-dom";

const EditButton = ({ to, label = "Edit", className = "" }) => (
  <Link
    to={to}
    className={`px-3 py-1.5 text-[11px] font-medium rounded-lg bg-[#f3eef8] text-[#7c5c9a] hover:bg-[#ede3f5] cursor-pointer transition-colors ${className}`}
  >
    {label}
  </Link>
);

export default EditButton;