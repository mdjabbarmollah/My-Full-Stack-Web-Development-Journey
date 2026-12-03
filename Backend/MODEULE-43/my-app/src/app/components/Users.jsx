import React, { use } from 'react';

const Users = ({ propsss }) => {
  
  const users = use(propsss)

  return (
    <div>
      <h2>users in the component:{users.length}</h2>
      {
        users.map(user =>
          <li key={user.id}>
          {user.name}:{user.email}
          </li>
        )
      }
    </div>
  );
};

export default Users;