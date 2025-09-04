import UserDataTable from "./components/data-table/users-data-table";

async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/");
  return response.json();
}

export default async function Home() {
  const users = await getUsers();

  return <UserDataTable users={users} />;
}
