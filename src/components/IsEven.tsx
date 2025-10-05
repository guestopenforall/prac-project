const IsEven = () => {
  const isEven = (x: number): boolean => {
    return x % 2 == 0;
  };
  return <div>{isEven(10) ? "Evennnnn" : "Odddddd"}</div>;
};

export default IsEven;
