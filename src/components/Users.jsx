import SingleCard from './SingleCard';

const Users = ({ usersdata, isLoading }) => {
  return (
    <div className="container">
      <div className="row g-5 mt-5 justify-content-center">
        {isLoading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <div className="spinner-border text-dark" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : usersdata.length === 0 ? (
          <div className="text-center mt-5">
            <h3>No Users Found</h3>
          </div>
        ) : (
          usersdata.map(user => (
            <SingleCard key={user.id} alldata={user} />
          ))
        )}
      </div>
    </div>
  );
};

export default Users;
