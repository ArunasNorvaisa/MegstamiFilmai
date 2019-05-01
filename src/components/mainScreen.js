import React from "react";
import GetRemote from "./getRemote";

function MainScreen() {
  const [lists, setLists] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);

  let listOfLists = {};
  React.useEffect(() => {
    async function createListOfLists() {
      await getLists();
      listOfLists.results.forEach(item => {
        lists.push(item);
      });
      setLists(lists);
      setLoaded(true);
    }
    createListOfLists();
  }, []);


  async function getLists() {
    try {
      const accountID = localStorage.getItem("account_id");
      const url = `https://api.themoviedb.org/4/account/${accountID}/lists?page=1`;
      const getRemoteOptions = {
        method: "GET"
      };
      listOfLists = await GetRemote(url, getRemoteOptions);
    } catch (err) {
      setError(err.toString());
    }
  }

  function renderLists() {
    return <div className="listsWrapper">
      <ul>
        {lists.map(item => (
          <li key={item.id}>
            {item.id}
          </li>
        ))}
      </ul>
    </div>;
  }

  return (
    <>
      {error && <div className="error">{error}</div>}
      {!error && loaded && renderLists()}
    </>
  );
}

export default MainScreen;
