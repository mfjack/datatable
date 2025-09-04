export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  company: {
    name: string;
  };
};

export type UserProps = {
  users: User[];
};
