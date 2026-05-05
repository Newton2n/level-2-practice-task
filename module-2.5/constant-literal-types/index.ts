const Colors = {
  Primary: "RED",
  Secondary: "BLUE",
} as const;

//? analogy breakdown
//typeof Colors;
// >>>

// type Transform  ={
//        Primary: "RED",
//   Secondary: "BLUE",
// }

// keyof
//>>>>
//ValidColor = keys from type Transform

//
//typeof Colors
//>>>>
//
// type Transform  ={
//        Primary: "RED",
//   Secondary: "BLUE",
// }

//*>>> final Colors[key]
//> result value

type ValidColor = (typeof Colors)[keyof typeof Colors];

const themeColor: ValidColor = "BLUE";

const setColor = (color: ValidColor) => {
  return color;
};

setColor("RED");
