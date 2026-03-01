import { useEffect, useState } from "react";
import { api } from "../../utils/appClient";
import { Link } from "react-router";

const Feed = () => {
  const [data, setData] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/api/profile/basic");
        setData(JSON.stringify(res.data));
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);

  return (
    <div>
      <h1>Feed</h1>
      <br />

      <p>
        <Link to="/profile">Profile</Link>
      </p>
      <p>
        <Link to="/logout">Logout</Link>
      </p>

      <br />
      <p>{data}</p>
    </div>
  );
};

export default Feed;
