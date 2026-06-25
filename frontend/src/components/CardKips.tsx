import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface ICardKipsProps {
  label: string;
  value: string;
  Icon: LucideIcon;
}
export function CardKips({ Icon, label, value }: ICardKipsProps) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          {<Icon className="w-5 h-5" />}
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-xl font-bold text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
