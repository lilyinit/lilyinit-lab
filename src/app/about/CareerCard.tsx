import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface CareerHistory {
  title: string;
  company: string;
  jobDescription: string[];
  duration: string;
}

const CareerCard = ({ career }: { career: CareerHistory }) => {
  return (
    <Card className="animate-slideup opacity-0 [--slidein-delay:300ms] tracking-tight">
      <CardHeader>
        <div className="flex justify-between">
          <div className="flex flex-col">
            <CardTitle className="text-xl">{career.title}</CardTitle>
            <CardDescription className="text-primary">
              {career.company}
            </CardDescription>
          </div>
          <p className="flex w-24 h-fit text-muted-foreground text-sm justify-end">
            {career.duration}
          </p>
        </div>
      </CardHeader>
      <CardContent className="text-pretty text-muted-foreground font-light">
        {career.jobDescription.map((item, index) => (
          <p className="mb-4" key={index}>
            {item}
          </p>
        ))}
      </CardContent>
    </Card>
  );
};

export default CareerCard;
