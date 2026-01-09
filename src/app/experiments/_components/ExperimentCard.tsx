import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bot } from "lucide-react";

export interface Experiment {
  title: string;
  description: string;
}

const ExperimentCard = (exp: Experiment) => {
  return (
    <Card className="gap-4 animate-slideup opacity-0 [--slidein-delay:300ms] transform transition duration-300 hover:-translate-y-1 active:translate-y-0.5 cursor-pointer">
      <CardHeader>
        <Bot className="w-10 h-10 bg-accent p-2 text-primary rounded-xl" />
      </CardHeader>
      <CardContent className="mb-10">
        <CardTitle className="mb-4">{exp.title}</CardTitle>
        <CardDescription className="text-balance">
          {exp.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="fixed bottom-6">
        <Badge className="lg:text-sm bg-accent text-primary hover:bg-primary hover:text-primary-foreground transform transition duration-300">
          see this experiment &rarr;
        </Badge>
      </CardFooter>
    </Card>
  );
};

export default ExperimentCard;
