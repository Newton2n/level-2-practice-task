const product = { id: 101, name: "Keyboard", price: 50 };

const getProductProp = <T, X extends keyof T>(obj: T, value: X) => {
  return obj[value];
};

getProductProp(product, "id");
getProductProp(product, "name");
getProductProp(product, "price");
// getProductProp(product, "model"); //! give error before compile
