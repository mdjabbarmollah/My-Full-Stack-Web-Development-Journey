'use client'
import Link from "next/link";
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Updateusesr from "./Updateusesr";

const Usercard = ({ propss }) => {
const router = useRouter()
  const { _id } = propss;
  
  const handelDeleteUser = async(id) => {
    console.log('delete', _id)

    const res = await fetch(`http://localhost:5000/users/${id}`,{
      method: "DELETE",
    })
    const afterdelete = await res.json()

    if (afterdelete.deletedCount > 0) {
      router.refresh()

    }

  }

  
  return (

    <div>
      <Card className="relative mx-auto w-full max-w-sm pt-0">
       
      
        <CardHeader>
          <CardAction>
           
          </CardAction>
          <CardTitle>{propss.name}</CardTitle>
          <CardDescription>
          Email: {propss.email}
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Link href={`/users/${propss._id}`}>
            <Button className="w-full">View Event</Button>
          </Link>

          <Updateusesr user ={propss} >
       </Updateusesr>
          
            <Button
              onClick={()=>handelDeleteUser(_id)}
              className="gap-8px">Delete
            </Button>
            
         
        </CardFooter>
      </Card>
    </div>
  );
};

export default Usercard;