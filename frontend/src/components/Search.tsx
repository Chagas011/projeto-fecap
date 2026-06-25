import { Search as SearchIcon } from "lucide-react";
import { Input } from "./ui/input";

interface ISearchProps {
  value: string;
  onChange: (value: string) => void;
}
export function Search({ onChange, value }: ISearchProps) {
  return (
    <div className="relative">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <Input
        placeholder="Buscar por nome ou curso..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-9 h-10"
      />
    </div>
  );
}
