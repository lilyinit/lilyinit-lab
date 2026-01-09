import CardsGrid from "./_components/CardsGrid";

const Experiments = () => {
  return (
    <div className="flex h-full w-full pt-20">
      <div className="fixed w-full h-full">
        <section className="h-full w-full gradient-bottom-right"></section>
      </div>
      <CardsGrid />
    </div>
  );
};

export default Experiments;
