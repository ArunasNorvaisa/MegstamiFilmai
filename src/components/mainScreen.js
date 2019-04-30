import React, { useState, useEffect } from 'react';
import GetRemote from './getRemote';

function MainScreen() {
  const [lists, setLists] = useState([]);
  const [error, setError] = useState(null);
  useEffect(() => {renderLists()});
  let listOfLists;

  async function getLists() {
    try {
      const accountID = localStorage.getItem('account_id');
      const url = `https://api.themoviedb.org/4/account/${accountID}/lists?page=1`;
      const getRemoteOptions = {
        method: "GET"
      };
      listOfLists = await GetRemote(url, getRemoteOptions);
    }
    catch (err) { setError(err.toString()); }
  }

  const renderLists = async () => {
    let markup = '';
    await getLists();
    console.log('listOfLists:', listOfLists);
    listOfLists.results.map(item => {
      console.log('item:', item);
      setLists(lists.push(item));
      console.log('lists:', lists);
      markup += `<div>${item.id}</div>`;
      return markup;
    });
    console.log('markup:', markup)
    return markup;
  }

  return <div className="listsWrapper">
    {error && <div className="error">{error}</div>}
    {!error && renderLists()}
  </div>;
}

export default MainScreen;
