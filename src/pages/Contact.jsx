import React, { use } from "react";
import { useLoaderData } from "react-router";
import PayBill from "./PayBill";
import { AuthContext } from "../provider/AuthProvider";

const Contact = () => {
  const data = useLoaderData();
  return (
    <div className="py-12 w-11/12 mx-auto">
      <h2 className=" text-center text-5xl font-bold pb-5" >Pay Your Bill</h2>
      <div className="" >
        <div className="flex flex-wrap gap-5 justify-center">
          {
            data.map((item) => (
              <PayBill item={item}
              ></PayBill>
            ))
          }
        </div>
       
      </div>
    </div>
  );
};

export default Contact;
