const FormTitle = ({ title1, title2 }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="w-6 h-6 inline-flex justify-center items-center font-medium text-sm text-white rounded-full bg-col-1 text-center">
        {title1}
      </span>
      <h3 className="font-medium text-[20px] leading-7.5 text-col-4 dark:text-white">
        {title2}
      </h3>
    </div>
  );
};

export default FormTitle;
