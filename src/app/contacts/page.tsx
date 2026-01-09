import { FileUser } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const Contacts = () => {
  return (
    <div className="flex h-screen w-full pt-20">
      <div className="fixed w-full h-full">
        <section className="h-full w-full gradient-bottom-left"></section>
      </div>
      <div className="flex flex-col h-full w-full items-center p-40 pt-60 gap-10 z-0">
        <h1 className="text-6xl font-bold tracking-tighter animate-slideup opacity-0 [--slidein-delay:300ms]">
          LET US EXPLORE AI TOGETHER
        </h1>
        <div className="flex gap-10 justify-center items-center">
          <Tooltip delayDuration={100}>
            <TooltipTrigger asChild>
              <Link
                href="https://github.com/lilyinit"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  alt=""
                  src="/github-mark.svg"
                  width={50}
                  height={50}
                  className="animate-slideup opacity-0 [--slidein-delay:500ms] transform transition duration-300 hover:-translate-y-1 active:translate-y-0.5"
                />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Github</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip delayDuration={100}>
            <TooltipTrigger asChild>
              <Link
                href="https://www.linkedin.com/in/lily-go-dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  alt=""
                  src="/linkedin.png"
                  width={50}
                  height={50}
                  className="animate-slideup opacity-0 [--slidein-delay:500ms] transform transition duration-300 hover:-translate-y-1 active:translate-y-0.5"
                />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>LinkedIn</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip delayDuration={100}>
            <TooltipTrigger asChild>
              <a
                href="/RESUME_GayoungGo.pdf"
                download="RESUME_GayoungGo.pdf"
                className="animate-slideup opacity-0 [--slidein-delay:500ms] transform transition duration-300 hover:-translate-y-1 active:translate-y-0.5"
              >
                <FileUser width={50} height={50} />
              </a>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>RESUME</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
