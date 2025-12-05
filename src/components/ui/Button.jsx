const Button = ({ children, className }) => {
  return (
    <button
      className={`flex items-center gap-1 max-h-12 min-h-10 px-8 py-3 border-[#F18A91] text-[#fff] rounded-[8px] font-medium text-sm sm:text-base bg-gradient-to-r from-[#E1000F] to-[#3333A7] shadow-lg ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
