import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

type ButtonProps = {
  buttonTitle: string;
  url: string;
};

const AddButton = ({ buttonTitle, url }: ButtonProps) => {
  return (
    <Button className = "h-10" asChild>
      <Link href={url}>
        <Plus />
        {buttonTitle}
      </Link>
    </Button>
  );
};

export default AddButton;
