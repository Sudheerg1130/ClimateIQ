import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">
        ClimateIQ
      </h1>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/compare">Compare</Link>
      </div>
    </nav>
  );
}

export default Navbar;