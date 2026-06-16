"use client"

import { SearchIcon,} from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../../ui/input-group";
import { useFilterStore } from "../../../store/filter-store";

const SearchBox = () => {
  const { search, setSearch } = useFilterStore();

  return (
    <InputGroup className="h-10 relative">
      <InputGroupInput
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
      />

      <InputGroupAddon className="flex justify-between items-center gap-2">
        <SearchIcon size={16} />
   
      </InputGroupAddon>
    </InputGroup>
  );
};

export default SearchBox;