import React from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { Helmet } from 'react-helmet-async';

import { Link } from 'react-router';
const PayBill = ({ item }) => {
  if (!item) return <div>No bill data available.</div>;
  return (
    <>
      <Helmet>
        <title>
          Pay-Bill
        </title>
      </Helmet>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img className="w-full h-[250px]"
            src={item.icon}
            alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title font-bold text-2xl">{item.organization}</h2>
          <p >Bill Type: {item.bill_type}</p>
          <p className='text-gray-500'>Due Amount: {item.amount}TK</p>
          <p className='text-red-600'>Last Date: {item.due_date}</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary cursor-pointer"><Link to={`/pay-now/${item.id}`}>Pay Bill</Link></button>
          </div>
        </div>
      </div>
    </>

  );
};

export default PayBill;