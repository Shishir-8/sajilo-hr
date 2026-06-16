// components/AttendanceOverview.jsx

const attendance = [
  {
    department: "Development",
    rate: "95%",
  },

  {
    department: "HR",
    rate: "91%",
  },

  {
    department: "Design",
    rate: "87%",
  },

  {
    department: "Marketing",
    rate: "90%",
  },
];

function AttendanceOverview() {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="font-bold mb-5">Attendance Overview</h2>

      {attendance.map((dept, index) => (
        <div key={index} className="mb-4">
          <div className="flex justify-between">
            <span>{dept.department}</span>

            <span>{dept.rate}</span>
          </div>

          <div className="bg-gray-200 h-2 rounded mt-2">
            <div
              className="bg-green-500 h-2 rounded"
              style={{
                width: dept.rate,
              }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AttendanceOverview;