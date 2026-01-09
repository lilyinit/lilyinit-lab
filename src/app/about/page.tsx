import ScrollIndicator from "@/src/components/ScrollIndicator";
import { CareerHistoryData } from "@/src/data/CareerHistory";
import Image from "next/image";
import CareerCard from "./CareerCard";

const About = () => {
  return (
    <div className="flex flex-col h-full w-full pt-20">
      <div className="fixed w-full h-full">
        <section className="h-full w-full gradient-top-right"></section>
      </div>
      <div className="flex flex-col h-full w-full">
        <div className="flex h-full w-full gap-10 p-40 px-50">
          <div className="flex flex-col h-80 w-full z-0 justify-center items-center">
            <Image
              src="/gradient.svg"
              alt=""
              width={400}
              height={400}
              className="blur-xl"
            />
          </div>
          <div className="flex flex-col h-full w-full z-0 text-balance">
            <h1 className="text-4xl font-bold mb-10 animate-slideup opacity-0 [--slidein-delay:300ms]">
              Bridge Between Human and AI
            </h1>
            <p className="text-pretty text-muted-foreground animate-slideup opacity-0 [--slidein-delay:700ms]">
              Front-End Developer with 8+ years of experience delivering
              scalable, data-driven web applications. Specialized in React,
              Next.js, and TypeScript with a strong focus on component-based
              design systems, state management (React Query, Context API), and
              performance optimization. <br />
              <br />
              Skilled at translating complex data into intuitive, interactive UI
              and collaborating with cross-functional Agile teams across Korea
              and Canada. <br />
              <br />
              Currently exploring how to build trust and clarity into AI-powered
              user experiences through writing and prototyping.
            </p>
          </div>
        </div>
        <ScrollIndicator />
      </div>
      <div className="flex h-fit w-full p-40 gap-6">
        <div className="flex flex-col h-full w-full z-0">
          <h1 className="text-4xl font-bold mb-10">Experiences</h1>
        </div>
        <div className="flex flex-col h-full w-full z-0 gap-6">
          {CareerHistoryData.map((item) => (
            <CareerCard key={item.company} career={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
