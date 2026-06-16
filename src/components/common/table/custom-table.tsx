"use client";


export type Col<T> = {
  title: string;
  render: (item: T) => React.ReactNode;
};

type Props<T> = {
  cols: Col<T>[];
  data: T[];
  loading?: boolean;
  hasSerialNum?: boolean;
  getItemId?: (item: T) => number;
};

export default function CustomTable<T extends { id: number }>({
  cols,
  data,
  loading = false,
  hasSerialNum = false,
  getItemId = (item: T) => item.id,
}: Props<T>) {
  const isEmpty = !loading && data.length === 0;
  const showData = !loading && data.length > 0;


  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="w-full border-collapse bg-white text-sm">
        {/* HEADER */}
        <thead className="bg-gray-100">
          <tr className="border-b border-gray-200">
            {hasSerialNum && (
              <th className="text-left px-4 py-3 font-semibold text-gray-600 tracking-wide uppercase text-xs">
                S.N
              </th>
            )}

            {cols.map((col, i) => (
              <th
                key={i}
                className="text-left px-4 py-3 font-semibold text-gray-600 tracking-wide uppercase text-xs"
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {/* SKELETON */}
          {loading &&
            Array.from({ length: 9 }).map((_, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b last:border-none animate-pulse"
              >
                {cols.map((_, colIndex) => (
                  <td key={colIndex} className="px-4 py-3">
                    <div className="h-4 w-full bg-gray-200 rounded" />
                  </td>
                ))}
              </tr>
            ))}

          {/* DATA */}
          {showData &&
            data.map((item, rowIndex) => {
                
              return (
                <tr
                  key={rowIndex}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  {hasSerialNum && (
                    <td className="px-4 py-3">{rowIndex + 1}</td>
                  )}
                  {cols.map((col, i) => (
                    <td key={i} className="px-4 py-3 text-gray-700">
                      {col.render(item)}
                    </td>
                  ))}
                </tr>
              );
            })}

          {/* EMPTY */}
          {isEmpty && (
            <tr>
              <td
                colSpan={cols.length}
                className="text-center py-10 text-gray-500"
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-lg">📭</span>
                  <p>No Data Available</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}