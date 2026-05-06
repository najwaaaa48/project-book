import { Link } from "react-router-dom";

const AddButton = ({ to, label = "Tambah", className = "" }) => (
  <Link
    to={to}
    className={`px-4 py-2 bg-[#BDA6CE] hover:bg-[#9c7ab8] text-white text-xs font-medium rounded-lg cursor-pointer transition-colors ${className}`}
  >
    {label}
  </Link>
);

export default AddButton;