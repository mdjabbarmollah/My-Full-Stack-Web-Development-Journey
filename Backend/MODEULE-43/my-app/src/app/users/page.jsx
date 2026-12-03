import React, { Suspense } from 'react';

import Users from '../components/Users';

const userPromise = async () => {
  const res = await fetch('http://localhost:5000/users')
  return await res.json();
}

const Userspage = async() => {
 
  return (
    <div >
      <Suspense fallback={<p>Loading...</p>}>
        
        <Users propsss = {userPromise()}></Users>
     </Suspense>
    </div>
  );

};

export default Userspage;
