import { useLoaderData, useNavigate } from "react-router";
import SingleApp from "../../components/SingleApp/SingleApp";
import SearchBar from "../../components/SearchBar/SearchBar";
import { useState } from "react";

const AllApp = () => {
  //   const navigate = useNavigate();
  const allApp = useLoaderData();
  const [searchValue, setSearchValue] = useState("");
  const filteredApps = allApp.filter((app) =>
    app.title.toLowerCase().includes(searchValue)
  );

  //   useEffect(() => {
  //     if (!filteredApps || filteredApps.length === 0) {
  //       navigate("/apps/notfound");
  //     }
  //   }, [filteredApps, navigate]);
  if (!filteredApps || filteredApps.length === 0) {
    <h1 className="text-4xl font-bold text-center mt-3 ">App is Not Found</h1>;
  }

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
        {filteredApps && filteredApps.length > 0 ? (
          filteredApps.map((app) => <SingleApp key={app.id} app={app} />)
        ) : (
          <h1 className="col-span-2 md:col-span-4 text-4xl font-bold flex items-center justify-center mt-3 text-gray-500">
            App is Not Found
          </h1>
        )}
      </div>
    </div>
  );
};

export default AllApp;
