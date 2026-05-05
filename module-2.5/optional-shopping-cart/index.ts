type CartItem = {
  name: string;
  price: number;
  quantity?: number;
};

type CalculateTotal = (cartItem: CartItem) => number;

const calculateTotal: CalculateTotal = (cartItem) => {
  const { price, quantity = 1 } = cartItem; //? hint work

  return quantity * price;
};

const newtonCartItem = {
  name: "ddr 4 ram",
  price: 8700,
  quantity: 2,
};
const newtonCartItem2 = {
  name: "1 tb nvme ssd",
  price: 13000,
};

// console.log(calculateTotal(newtonCartItem));
// console.log(calculateTotal(newtonCartItem2));

const calculateTotal2 = ({
  price,
  quantity = 1,
  ...input
}: CartItem): number => {
  return price * quantity;
};

console.log(calculateTotal2(newtonCartItem));
console.log(calculateTotal2(newtonCartItem2));
