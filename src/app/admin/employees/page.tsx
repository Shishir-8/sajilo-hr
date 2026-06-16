"use client";

import PageHeader from "@/components/common/page-header/page-header";
import CustomTable from "@/components/common/table/custom-table";
import { getEmployees } from "@/services/employee-service";
import React, { useEffect, useState } from "react";
import { EmployeeTableColumns } from "./components/employee-constant";
import CustomPagination from "@/components/common/table/custom-pagination";
import { useFilterStore } from "@/store/filter-store";
import useDebounce from "@/hooks/use-debounce";

const EmployeePage = () => {
  const { search } = useFilterStore();
  const debouncedSearch = useDebounce(search, 500);

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const limit = 9;

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);

      try {
        const res = await getEmployees(
          page,
          limit,
          debouncedSearch
          
        );

        setData(res.documents);
        setTotal(res.total);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [page, debouncedSearch]);

  // reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const totalPages = Math.ceil(total / limit);

  return (
    <section className="space-y-4 p-8">
      <PageHeader
        url="/admin/employees/add-employees"
        buttonTitle="Add Employee"
        title="Employees Page"
      />

      <CustomTable
        cols={EmployeeTableColumns()}
        data={data}
        loading={loading}
      />

      {total > 0 && (
        <CustomPagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </section>
  );
};

export default EmployeePage;