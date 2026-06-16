"use client";

import { MoreVertical, Eye, Edit, Trash2 } from "lucide-react";
import { Button } from "../../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { useState } from "react";

interface TableActionProps<T extends {id:number}>{
  type: string,
  data: T
}

const TableAction = <T extends {id: number}>({
  type,
  data
}: TableActionProps<T>) => {


  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </PopoverTrigger>

        <PopoverContent side="right" align="start" className="w-36 p-2">
          <div className="flex flex-col gap-1">
            {/* VIEW */}
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 justify-start"
            >
              <Eye className="w-4 h-4" />
              View
            </Button>

            {/* EDIT */}
            <Button
     
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 justify-start text-blue-500"
            >
              <Edit className="w-4 h-4" />
              Edit
            </Button>

            {/* DELETE */}
            <Button
        
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 justify-start text-red-600"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </PopoverContent>
      </Popover>

    </>
  );
};

export default TableAction;