import { Link } from "react-router";

const NoPage = () => {
  return (
    <div className="text-center py-5">
      <h2>404. This is not the page you want.</h2>
      <Link to="/">Back to your tasks</Link>
    </div>
  );
};

export default NoPage;
