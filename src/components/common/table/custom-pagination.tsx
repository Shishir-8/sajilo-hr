import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

type CustomPaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const CustomPagination = ({
  page,
  totalPages,
  onPageChange,
}: CustomPaginationProps) => {
  return (
    <div className="flex items-center justify-between mt-4">
      <p className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ArrowLeft />
          Previous
        </Button>

        <Button
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
};

export default CustomPagination;