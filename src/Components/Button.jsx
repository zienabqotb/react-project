import { useNavigate } from "react-router";
export default function Button({
  nameofButton,
  iconLeft,
  iconRight,
  color,
  className,
  borderColor,
  typeBtn,
  to,
  onClick
}) {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (typeof to === "string" && to.trim() !== "") {
      navigate(to);
    }
  };

  return (
    <div className={className}>
      <button
        onClick={handleClick}
        type={typeBtn}
        className={` bg-${color} border-${borderColor}  cursor-pointer text-[#0F172B] flex justify-center items-center  w-full py-2.5 rounded-lg hover:bg-[#132041f2] hover:text-primary transition-colors duration-300`}
      >
        {iconLeft && <span className="md:mr-2 ">{iconLeft}</span>}
        {nameofButton}
        {iconRight && <span className="md:ml-2 ">{iconRight}</span>}
      </button>
    </div>
  );
}
