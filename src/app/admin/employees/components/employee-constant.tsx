import { Col } from "@/components/common/table/custom-table";
import TableActions from "@/components/common/table/table-actions";


export type Employee = {
    id:number;
    name:string;
    email:string;
    position: string;
    department: string;
}

export const EmployeeTableColumns = (): Col<Employee>[] => {
    return [
        {
            title: "Name",
            render: (item) => <p>{item.name}</p>
        },

        {
            title: "Email",
            render: (item) => <p>{item.email}</p>
        },
         {
            title: "Position",
            render: (item) => <p>{item.position}</p>
        },
         {
            title: "Department",
            render: (item) => <p>{item.department}</p>
         },

         {
            title: "Actions",
            render: (item) => (
                <div onClick={(e) => {
                    e.stopPropagation()
                }}>
                    <TableActions type="employees" data={item} />
                    
                </div>
            )
         }
    ]
}