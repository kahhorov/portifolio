import Button from "../button/Button";

function HerroText() {
  return (
    <div className="contain mt-10 lg:mt-48 flex flex-col text-center justify-center items-center lg:text-start lg:justify-start lg:items-start">
      <div className="bg-primary-30 border border-[rgba(124, 58, 237, 0.1)] text-herro-text py-2.5 px-4 rounded-2xl w-[201px] text-sm mb-8">
        👋 Hello, I'm Sherjahon
      </div>
      <div className="text-white">
        <h1 className="text-2xl lg:text-7xl lg:w-[612px] lg:leading-[72px] mb-4">
          Frontend Developer
        </h1>
        <p className="lg:text-2xl text-[rgba(209, 213, 220, 1)]">
          I build interactive and responsive web experiences.
        </p>
      </div>
      <div className="flex gap-4 mt-8">
        <Button
          text="View My Work"
          twStyle="bg-herro-text rounded-2xl text-white py-2 px-4 lg:py-3.5 lg:px-[31px]"
        />
        <Button
          text="Contact Me"
          twStyle="bg-white-10 rounded-2xl text-herro-text py-2 px-4 lg:py-3.5 lg:px-[31px]"
        />
      </div>
    </div>
  );
}

export default HerroText;
