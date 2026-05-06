import { Link } from "react-router-dom";

const CancelButton = ({ to, onClick, label = "Batal", className = "" }) => {
  if (to) {
    return (
      <Link
        to={to}
        className={`flex-1 py-2 text-xs font-medium rounded-lg bg-[#f3eef8] text-[#7c5c9a] hover:bg-[#ede3f5] cursor-pointer transition-colors text-center ${className}`}
      >
        {label}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`flex-1 py-2 text-xs font-medium rounded-lg bg-[#f3eef8] text-[#7c5c9a] hover:bg-[#ede3f5] cursor-pointer transition-colors ${className}`}
    >
      {label}
    </button>
  );
};

export default CancelButton;