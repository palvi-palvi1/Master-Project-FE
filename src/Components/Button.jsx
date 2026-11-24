
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Button = () => {
    const navigate = useNavigate();

    return (
        <div className="-mt-5 flex w-full justify-center">
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 rounded-xl bg-[#0B3F38] px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-teal-900"
            >
                <ArrowLeft size={18} />
                Back to Results
            </button>
        </div>
    );
};

export default Button;
