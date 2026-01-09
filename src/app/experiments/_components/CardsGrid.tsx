import { ExperimentsData } from "@/src/data/Experiments";
import ExperimentCard from "./ExperimentCard";

const CardsGrid = () => {
  return (
    <div className="grid grid-cols-3 w-full h-full p-20 px-60 gap-6">
      {ExperimentsData.map((item, index) => (
        <ExperimentCard
          key={index}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
};

export default CardsGrid;
