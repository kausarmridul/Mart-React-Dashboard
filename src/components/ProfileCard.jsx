const ProfileCard = ({
  icon1,
  icon2,
  icon3,
  icon4,
  img1,
  title1,
  title2,
  title3,
  title4,
  title5,
  title6,
  title7,
  title8,
  title9,
  title10,
}) => {
  return (
    <div className="bg-white p-4 md:p-8 dark:bg-dark-1 shadow-col-2 rounded-[16px] flex flex-col gap-8 h-full">
      <div className="text-center">
        <img src={img1} alt="User" className="rounded-full img-fluid mx-auto" />
        <h3 className="mt-3 font-bold text-sm leading-5.5 text-col-4 dark:text-white">
          {title1}
        </h3>
        <p className="mt-0.5 text-col-5 dark:text-white font-normal text-sm leading-5.5 break-all">
          {title2}
        </p>
        <hr className="bg-col-8 h-px mt-5" />
      </div>
      <div>
        <ul className="grid gap-4 px-4">
          <li className="flex gap-4">
            <div className="pt-1">{icon1}</div>
            <div>
              <h3 className="font-semibold text-col-4 dark:text-white text-sm leading-5.5 mb-1">
                {title3}
              </h3>
              <p className="text-col-5 dark:text-white font-normal text-sm leading-5.5">
                {title4}
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <div className="pt-1">{icon2}</div>
            <div>
              <h3 className="font-semibold text-col-4 dark:text-white text-sm leading-5.5 mb-1">
                {title5}
              </h3>
              <p className="text-col-5 dark:text-white font-normal text-sm leading-5.5">
                {title6}
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <div className="pt-1">{icon3}</div>
            <div>
              <h3 className="font-semibold text-col-4 dark:text-white text-sm leading-5.5 mb-1">
                {title7}
              </h3>
              <p className="text-col-5 dark:text-white font-normal text-sm leading-5.5">
                {title8}
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <div className="pt-1">{icon4}</div>
            <div>
              <h3 className="font-semibold text-col-4 dark:text-white text-sm leading-5.5 mb-1">
                {title9}
              </h3>
              <p className="text-col-5 dark:text-white font-normal text-sm leading-5.5">
                {title10}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProfileCard;
