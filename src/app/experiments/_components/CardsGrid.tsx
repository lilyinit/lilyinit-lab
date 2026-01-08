import { Rocket, Sparkles } from "lucide-react";
import Card from "./Card";

const CardsGrid = () => {
  return (
    <div className="grid grid-cols-3 w-full h-full p-20 px-60">
      <Card>test</Card>
      <Card icon={Sparkles}>test</Card>
      <Card icon={Rocket}>test</Card>
    </div>
  );
};

export default CardsGrid;
