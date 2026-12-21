const User = ({getUser, onClick, name, value}) => {
  return (
    <div>
      <h1>User Profile</h1>
      <button onClick={() => getUser(name)}>Update Profile</button>
      <button onClick={() => onClick(value)}>User value</button>
    </div>
  );
};

export default User;