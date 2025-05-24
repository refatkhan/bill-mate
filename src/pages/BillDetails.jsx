import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BillDetails = () => {
    const data = useLoaderData();
    const { id } = useParams();

    const item = data.find((item) => item.id.toString() === id.toString());

    if (!item) return <NotFoundCard />;

    return (
        <div className=" w-11/12 mx-auto rounded-xl p-6 flex flex-col md:flex-row items-center space-x-6 md:h-[85vh]">
            <div className="flex-1 flex-col items-center justify-center border border-gray-300">
                <img src={item.icon} alt={`${item.organization} Logo`} className=" w-[250px] md:w-full" />
            </div>
            <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800">{item.organization}</h2>
                <p className="text-gray-500">{item.bill_type}</p>

                <div className="my-4">
                    <p className="text-lg font-bold text-gray-900">
                        Amount: {item.amount} BDT
                    </p>
                    <p className="text-sm text-gray-600 mt-3">
                        Due Date: {item.due_date}
                    </p>
                </div>
                <button
                    className="px-10 bg-green-500 text-white font-bold py-3  rounded hover:bg-green-600">
                    Pay Bill
                </button>
            </div>
        </div>
    );
};

export default BillDetails;