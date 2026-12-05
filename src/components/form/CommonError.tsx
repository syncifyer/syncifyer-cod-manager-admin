interface CommonErrorProps {
  title: string;
  id?: string;
  classes?: string;
}

const CommonError = ({ title, id, classes }: CommonErrorProps) => {
  return (
    <div id={id} role="alert" className={`mt-1 min-h-[16px] text-xs text-danger ${classes ?? ""}`}>
      {title}
    </div>
  );
};

export default CommonError;
