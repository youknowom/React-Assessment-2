import React, { useEffect, useState } from "react";

function SampleData() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1").then((response) =>
      response
        .json()
        .then((finalData) => {
          setUsers(finalData);
          setLoading(false);
        })
        .catch((error) => {
          console.log("Error While Featching");
          setError(error.message);
          setLoading(false);
        }),
    );
  }, []);
  if (loading) return <p>Loading....</p>;
  if (error) return <p>Something went wrong</p>;
  return (
    <div className="bg-amber-400">
      <h3 className="text-3xl font-bold">User Data Fetching</h3>
      <h3>id : {users.id}</h3>
      <h3>username : {users.username}</h3>
      <h3>email : {users.email}</h3>
    </div>
  );
}

export default SampleData;
