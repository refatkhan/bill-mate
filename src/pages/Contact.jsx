import React, { use } from "react";
import { useLoaderData } from "react-router";
import PayBill from "./PayBill";
import { AuthContext } from "../provider/AuthProvider";

const Contact = () => {
  const data = useLoaderData();
  const { balance } = use(AuthContext)
  return (
    <div className="py-12 w-11/12 mx-auto">
      <h2 className=" text-center text-4xl font-semibold pb-5" >Pay Bill</h2>
      <div className="grid grid-cols-12 gap-5" >

        <div className="grid col-span-9 justify-between grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">
          {
            data.map((item) => (
              <PayBill item={item}
              ></PayBill>
            ))
          }
        </div>
        <div className="col-span-3">
          <h3 className="text-center">Balance & History</h3>
          <h6>Balance: {balance}</h6>
          
        </div>
      </div>
    </div>
  );
};

export default Contact;
