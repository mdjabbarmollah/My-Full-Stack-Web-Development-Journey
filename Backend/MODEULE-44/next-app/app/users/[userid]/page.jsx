

const UserdetailPage =async ({params}) => {
  const { userid } = await params

 const res = await fetch (`http://localhost:5000/users/${userid}`)
  const userdata = await res.json();
  
  return (
    <div>
      <h2>Name: {userid}</h2>
      <p>Name:{userdata.name}</p>
<p>Email:{userdata.email} </p>
    </div> 
  );

};

export default UserdetailPage;