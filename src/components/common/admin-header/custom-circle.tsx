import React from "react";

type CustomCircleProps = {
  icon: React.ElementType;
  onClick?: () => void;
};

const CustomCircle = ({ icon: Icon, onClick }: CustomCircleProps) => {
  return (
    <div
      onClick={onClick}
      className="bg-gray-100 p-2 flex items-center justify-center w-10 h-10 rounded-full"
    >
      <Icon className="text-indigo-500" />
    </div>
  );
};

export default CustomCircle;