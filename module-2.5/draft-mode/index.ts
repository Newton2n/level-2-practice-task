interface MyDocument {
  title: string;
  content: string;
  author: string;
}

type Draft<T> = {
  readonly [K in keyof T]?: T[K];
};

type NewDraft = Draft<MyDocument>



const myDocumentDraft :NewDraft ={
    title :"Loop in types",
} // more readable


// type Draft<T> = {
// readonly [P in keyof T]?: T[P];
// };
// const myDraft: Draft<MyDocument> = { title: "Draft 1" }; //! messy code



