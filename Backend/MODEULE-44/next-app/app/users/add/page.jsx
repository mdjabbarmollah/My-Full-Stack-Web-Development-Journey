'use client'

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { redirect } from "next/navigation";

const Newuserpage = () => {

  const handelnewuser = async e => {
    e.preventDefault();
    const form = e.currentTarget
    const formData = new FormData(form);
    const newUser = Object.fromEntries(formData.entries());
    console.log(newUser);
    
    const res = await fetch("http://localhost:5000/fontendusers", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },
      
      body: JSON.stringify(newUser),
      
    })
    console.log('response from server', res);

    if (res.ok) {
  

      const aftersubmit = await res.json();
      console.log(aftersubmit);
    }
    
    if (aftersubmit.insertedId) {
      redirect('/users')
    }
  };

  return (
    
      <form onSubmit={handelnewuser}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="fieldgroup-name">Name</FieldLabel>
         
          <Input
            id="fieldgroup-name"
            name="name"            // ✅ নতুন: FormData এই name দেখেই ডেটা তোলে
            placeholder="Jordan Lee"
            required               // ✅ নতুন: নাম ফাঁকা থাকলে সাবমিট হবে না
          />
          </Field>
          <Field>
          <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
          
          <Input
            id="fieldgroup-email"
            name="email"           // ✅ নতুন: এটাও জরুরি
            type="email"
            placeholder="name@example.com"
            required               // ✅ নতুন: ইমেইল ফাঁকা থাকলে সাবমিট হবে না
          />

            <FieldDescription>
              We&apos;ll send updates to this address.
            </FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <Button type="reset" variant="outline">
              Reset
            </Button>
            <Button type="submit">Submit</Button>
          </Field>
        </FieldGroup>
      </form>
      
   
  );

};

export default Newuserpage;