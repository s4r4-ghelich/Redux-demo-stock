import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "../redux/user/userActions";

function UsersList() {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

  //   if (loading) return <p>...loading</p>;
  // if (error) return <p>{error}</p>;
  // return data.map(user=>...)

  return (
    <div>
      <h2>UsersList</h2>
      {loading ? (
        <p>...loading</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div>
          {data && data.map((user) => <li key={user.id}>{user.name}</li>)}
        </div>
      )}
    </div>
  );
}

export default UsersList;
