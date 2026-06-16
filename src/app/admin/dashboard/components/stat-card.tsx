import React from "react";

type StatCardProps = {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description?: string;
  trend?: "up" | "down" | "neutral";
};

const StatCard = ({
  title,
  value,
  icon: Icon,
  description,
  trend = "neutral",
}: StatCardProps) => {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border hover:shadow-md transition-all hover:translate-y-1 duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-2">{title}</p>
          <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
        </div>

        <div
          className={`
            p-3 rounded-full
            ${
              trend === "up"
                ? "bg-green-100 text-green-600"
                : trend === "down"
                  ? "bg-red-100 text-red-600"
                  : "bg-indigo-100 text-indigo-600"
            }
          `}
        >
          <Icon size={20} />
        </div>
      </div>

      {description && (
        <p
          className={` text-xs mt-4 ${
            trend === "up"
              ? "text-green-600"
              : trend === "down"
                ? "text-red-600"
                : "text-indigo-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default StatCard;