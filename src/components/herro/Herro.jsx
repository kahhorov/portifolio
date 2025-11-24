import HerroImg from "../herro img/HerroImg";
import HerroText from "../herro Text/HerroText";

function Herro() {
  return (
    <section className="bg-linear-to-t from-herro-bg-b to-herro-bg-t h-screen lg:h-[90vh]">
      {/* herro-text */}
      <div className="contain grid grid-cols-1 lg:grid-cols-2 md:justify-between gap-10">
        <HerroText />
        <HerroImg />
      </div>
    </section>
  );
}

export default Herro;
