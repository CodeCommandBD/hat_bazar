"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

const SearchBar = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [featuredProduct, setFeaturedProduct] = useState([]);

  // ### REF
  const searchRef = useRef<HTMLDivElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  // #### Function
  const toggleMobileSearch = () => {
    setShowSearch(!showSearch)
    if(!showSearch){
      // reset search when open
      setSearch('')
      // show Result immediately when oping search
      setShowResult(true)
    }
  };

  return (
    <div className="relative lg:w-full">
      {/* Mobile Searchbar */}
      <button onClick={toggleMobileSearch} className="cursor-pointer lg:hidden">
        {showSearch 
        ? 
        <X  className="hover:text-purple-800 text-white duration-300"></X> 
        : 
        <Search  className="hover:text-purple-800 text-white duration-300"></Search>}
      </button>

      {/* Desktop Searchbar */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="relative hidden lg:flex items-center "
      >
        <input
          type="text"
          placeholder="Search here..."
          className="flex-1 py-2 rounded-md  px-4 bg-white placeholder:font-semibold placeholder:tracking-wide text-black outline-purple-600"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={(e) => setShowResult(true)}
        />
        <div className="absolute right-3 text-black cursor-pointer">
          {search ? (
            <X
              className="hover:text-purple-800 text-gray-500 duration-300"
              onClick={() => setSearch("")}
            ></X>
          ) : (
            <Search></Search>
          )}
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
