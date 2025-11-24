import herroImg from "../../assets/my-img.jpg";
function HerroImg() {
  return (
    <div className="flex items-end justify-center">
      <img
        src={herroImg}
        alt="herro img"
        className="w-[600px] lg:w-[506px] lg:h-[504px] rounded-full object-cover"
      />
    </div>
  );
}

export default HerroImg;
