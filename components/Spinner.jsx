import { FaSpinner } from "react-icons/fa";
function Spinner() {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <FaSpinner className="animate-spin text-stone-700" size={50} />
    </div>
  );
}

export default Spinner;
