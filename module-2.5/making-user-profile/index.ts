type Person = { name: string; age: number };
type JobDetails = { role: string; salary: number };

type Employee = Person & JobDetails;

type GetProfile = (profile: Employee) => string;

const getProfile: GetProfile = (profile) => {
  const { name, role } = profile;
  const result = `Name: ${name}, Role: ${role}.`;
  return result;
};

const employee1: Employee = {
  name: "Newton",
  age: 22,
  role: "Backend developer",
  salary: 88500,
};


console.log(getProfile(employee1))
