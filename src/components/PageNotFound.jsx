import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div>
      <h2>404 error</h2>
      <p>Ooops! Siden finnes ikke.</p>
      <Link to={"/"}>
        <button>Gå hjem igjen</button>
      </Link>
    </div>
  );
};

export default PageNotFound;
