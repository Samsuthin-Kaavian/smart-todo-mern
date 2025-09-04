export type Todo = {
  _id: string;
  title: string;
  description?: string;
  status: "open" | "done";
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
};
