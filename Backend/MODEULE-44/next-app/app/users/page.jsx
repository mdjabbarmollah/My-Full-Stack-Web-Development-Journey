
import Usercard from '../../components/Usercard';

const Userspage =async () => {
  const res = await fetch(`http://localhost:5000/users`);
  const users = await res.json();
  
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 gap-4'>
      {
        users.map(parameters => <Usercard key={parameters._id} propss= {parameters}/>)
  }
    </div>
  );

};

export default Userspage;
