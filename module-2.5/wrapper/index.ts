type Communication = ["newton", "level2"];
type Str = string;

type DataType<T> = T extends string[] ? "Large" : "Small";

const hope: DataType<Communication> = "Large";

const res: DataType<Str> = "Small";
