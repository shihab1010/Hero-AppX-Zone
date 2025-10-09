import { useLoaderData, useNavigate, useNavigation } from "react-router";
import SingleApp from "../../components/SingleApp/SingleApp";
import SearchBar from "../../components/SearchBar/SearchBar";
import { useEffect, useState } from "react";
import LoadingSpinner from "../LoadeingSpinner/LoadingSpinner";

const AllApp = () => {
  const navigate = useNavigate();

  const allApp = useLoaderData();
  const [searchValue, setSearchValue] = useState("");
  const filteredApps = allApp.filter((app) =>
    app.title.toLowerCase().includes(searchValue)
  );

  useEffect(() => {
    if (!filteredApps || filteredApps.length === 0) {
      navigate("/error");
    }
  }, [filteredApps, navigate]);

  const navigation = useNavigation();

  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    let timer;

    if (navigation.state === "loading") {
      setShowLoading(true);
    } else {
      timer = setTimeout(() => setShowLoading(false), 1000);
    }

    return () => clearTimeout(timer);
  }, [navigation.state]);
  return (
    <div className="max-w-11/12 mx-auto py-10">
      <h1 className="text-3xl font-bold text-center">Our All Applications</h1>
      <p className="text-center text-gray-600 mt-3">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="flex items-center justify-between">
        <p className="font-bold">
          (<span>{filteredApps.length}</span>) Apps Found
        </p>
        <SearchBar
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        ></SearchBar>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {showLoading ? (
          <div className="grid col-span-4">
            <LoadingSpinner />
          </div>
        ) : (
          filteredApps.map((app) => <SingleApp key={app.id} app={app} />)
        )}
      </div>
    </div>
  );
};

export default AllApp;
