import { ChevronDown } from "lucide-react";

const ScrollIndicator = () => {
  return (
    <div className="flex justify-center">
      <ChevronDown
        className="h-5 w-5 text-primary animate-scroll-chevron"
        strokeWidth={1.5}
      />
    </div>
  );
};

export default ScrollIndicator;
