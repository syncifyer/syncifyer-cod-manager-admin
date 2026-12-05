import CircularProgress from "src/components/CircularProgress";

const PageLoading = () => {
  return (
    <div className="flex min-h-[40vh] w-full items-center justify-center text-primary">
      <CircularProgress size={25} />
    </div>
  );
};

export default PageLoading;
