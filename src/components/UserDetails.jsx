import { useParams } from "react-router-dom";

export const UserDetails = () => {
  const params = useParams();
  const userId = params.id;
  return (
    <>
      <h2>User Details {userId}</h2>
    </>
  );
};
