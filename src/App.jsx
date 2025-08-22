import { useState } from 'react';
import Header from './components/Header';
import Search from './components/Search';
import Users from './components/Users';
import axios from 'axios';

const App = () => {
  const [users, setUsers] = useState([]);
  const [searched, setSearched] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false); 

  const searchUser = (key) => {
    setKeyword(key);
    setIsLoading(true);       
    setSearched(false);       

    axios.get(`https://api.github.com/search/users?q=${key}`)
      .then(res => {
        setUsers(res.data.items);
        setSearched(true);
      })
      .catch(() => {
        setUsers([]);
        setSearched(true);
      })
      .finally(() => setIsLoading(false)); 
  };

  return (
    <div>
      <Header />
      <Search sendValue={searchUser} />
     {isLoading || searched ? (
    <Users usersdata={users} isLoading={isLoading} />
) : null}

    </div>
  );
};

export default App;



