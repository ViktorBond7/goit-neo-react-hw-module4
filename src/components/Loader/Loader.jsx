import { RingLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
};

const Loader = () => {
  return (
    <>
      <RingLoader
        cssOverride={override}
        size={100}
        aria-label="Loading Spinner"
        data-testid="loader"
        color="#1557a2"
      />
    </>
  );
};

export default Loader;
