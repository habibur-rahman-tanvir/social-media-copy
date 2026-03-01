import { MdAdd, MdMenu, MdSearch } from "react-icons/md";
import { Link } from "react-router";

const Header = () => {
  return (
    <header className="flex justify-between p-2">
      <Link>
        <h1 className="text-blue-500 text-4xl font-semibold">SocialNet</h1>
      </Link>
      <div className="flex space-x-1.5">
        <Link to="/profile/addpost">
          <MdAdd className="text-4xl p-1 bg-gray-200 text-gray-700 rounded-full" />
        </Link>
        <Link>
          <MdSearch className="text-4xl p-1 bg-gray-200 text-gray-700 rounded-full" />
        </Link>
        <Link>
          <MdMenu className="text-4xl p-1 bg-gray-200 text-gray-700 rounded-full" />
        </Link>
      </div>
    </header>
  );
};

export default Header;
