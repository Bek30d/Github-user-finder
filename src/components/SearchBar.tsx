import { TextField } from "@mui/material";
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import useUserData from "../hooks/useUserData";
import useUserRepos from "../hooks/useUserRepos";
import { useUserRepoContext } from "../context/UserRepoContext";

const SearchBar = () => {
  const [searchValue, setSearchValue] = useState("");
  const { searchUser } = useUserData();
  const debounced = useDebounce(searchValue, 500);
  const { searchRepos } = useUserRepos();
  const { setUserName } = useUserRepoContext();

  useEffect(() => {
    searchUser(debounced);
    searchRepos(debounced);
    setUserName(debounced);
  }, [debounced, searchUser, searchRepos]);

  return (
    <div className="flex justify-center">
      <TextField
        label="Search GitHub username"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        size="small"
        className="w-1/2"
      />
    </div>
  );
};

export default SearchBar;
