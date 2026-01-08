import Link from "next/link";
// import BlurText from "./BlutText";
import classNames from "classnames";

const style = {
  leftContainer: classNames(
    "flex flex-col w-1/4 h-full font-poppins font-extralight italic text-text text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl justify-end pb-20 p-10 tracking-tighter text-nowrap",
    "animate-slidein opacity-0 [--slidein-delay:1300ms]"
  ),
  rightContainer: classNames(
    "flex flex-col w-3/4 h-full font-poppins text-4xl md:text-6xl xl:text-[110px] 2xl:text-[140px] text-nowrap tracking-[-0.08em] pt-10"
  ),
  link: classNames(
    "text-base md:text-lg lg:text-xl tracking-tighter hover:text-primary-dark duration-300 transition-colors ease-in-out",
    "animate-slidein opacity-0 [--slidein-delay:900ms]"
  ),
};

const Hero = () => {
  return (
    <div className="flex w-full h-full">
      <div className="fixed w-full h-full -z-10">
        <section className="h-full w-full mesh-custom-blur"></section>
      </div>
      <div className="relative flex h-full w-full z-0">
        <div className={style.leftContainer}>
          I spend a lot of time
          <br />
          thinking about how to make <br />
          AI easier for people to use <br />
          <br />
          Frontend engineer <br />
          exploring AI UI/UX <br />
          through writing and prototyping
        </div>
        <div className={style.rightContainer}>
          <div className="animate-slidein opacity-0 [--slidein-delay:100ms]">
            BUILDING TRUST INTO
          </div>
          <div className="animate-slidein opacity-0 [--slidein-delay:500ms]">
            AI EXPERIENCES
          </div>
          {/* <BlurText
            text="BUILDING TRUST INTO"
            direction="bottom"
            delay={400}
            stepDuration={0.5}
          />
          <BlurText
            text=""
            direction="bottom"
            delay={400}
            stepDuration={0.5}
          /> */}
          <Link href="/experiments" className={style.link}>
            [view my experiments →]
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
