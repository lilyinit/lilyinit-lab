import classNames from "classnames";
import Link from "next/link";

const style = {
  logo: classNames(
    "flex h-full w-50 justify-center items-center p-8 duration-300 ease-in-out",
    "font-medium",
    "text-2xl",
    "active:translate-y-0.5"
  ),
  link: classNames(
    "flex h-full w-28 justify-center items-center m-4 hover:text-text duration-300 ease-in-out",
    "text-shade-light",
    "text-base",
    "active:translate-y-0.5"
  ),
};

const Nav = () => {
  return (
    <div className="absolute top-0 flex w-full h-20 justify-between text-lg font-poppins font-light">
      <div className="flex w-fit h-full items-center justify-center">
        <Link href="/" className={style.logo}>
          LILYINIT.
        </Link>
      </div>
      <div className="flex w-96 h-full p-4 items-center justify-evenly">
        <Link href="/about" className={style.link}>
          about
        </Link>
        <Link href="/experiments" className={style.link}>
          experiments
        </Link>
        <Link href="/contacts" className={style.link}>
          contacts
        </Link>
      </div>
    </div>
  );
};

export default Nav;
