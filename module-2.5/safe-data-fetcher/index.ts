type UserResponse = {
  info?: {
    address?: {
      zipCode?: string;
    };
  };
};

const getZipCode = (userApiData: UserResponse): string => {
  const zipCode = userApiData?.info?.address?.zipCode ?? "00000";
  return zipCode;
};

const apiResponse: UserResponse = {
  info: {
    address: {
      zipCode: "8232",
    },
  },
};
const apiResponse1: UserResponse = {
  info: {
    address: {},
  },
};

console.log(getZipCode(apiResponse));


console.log(getZipCode(apiResponse1));
