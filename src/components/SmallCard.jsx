const SmallCard = ({ title, number, img, imgTitle, className = "" }) => {
  return (
    <div
      className={`flex items-center justify-between gap-2 bg-white dark:bg-dark-1 shadow-col-2 rounded-[12px] ${className} gap-2`}
    >
      <div>
        <h4 className="text-col-5 dark:text-white font-medium text-sm leading-5.5">
          {title}
        </h4>
        <h2 className="font-semibold dark:text-white text-2xl leading-10 text-col-4">
          {number}
        </h2>
      </div>
      <div>
        <img src={img} alt={imgTitle} className="img-fluid" />
      </div>
    </div>
  );
};

export default SmallCard;
