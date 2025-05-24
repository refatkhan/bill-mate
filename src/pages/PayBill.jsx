import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';
const PayBill = ({ item }) => {
    const notify = () => toast("Bill paid Success")
    const { balance, setBalance } = use(AuthContext)
    if (!item) return <div>No bill data available.</div>;
   
    const handleBill = () => {
        if (balance < item.amount || balance === 0) {
            alert("Insufficient balance");
            return;
        }
        setBalance(prev => prev - item.amount);
        notify()
    };
    return (
        <>
            <Helmet>
                <title>
                    Pay-Bill
                </title>
            </Helmet>
            <div className="overflow-x-auto ">
                <div>
                    <table className="min-w-full bg-white border border-gray-200 rounded">
                        <tbody>
                            <tr>
                                <th className="text-left px-4 py-2 border-b">Provider</th>
                                <td className="px-4 py-2 border-b">{item.provider}</td>
                            </tr>
                            <tr>
                                <th className="text-left px-4 py-2 border-b">Service Type</th>
                                <td className="px-4 py-2 border-b">{item.serviceType}</td>
                            </tr>
                            <tr>
                                <th className="text-left px-4 py-2 border-b">Amount</th>
                                <td className="px-4 py-2 border-b">৳ {item.amount}</td>
                            </tr>
                            <tr>
                                <th className="text-left px-4 py-2 border-b">Due Date</th>
                                <td className="px-4 py-2 border-b">{item.dueDate}</td>
                            </tr>
                            <tr>
                                <th className="text-left px-4 py-2 border-b">Action</th>
                                <td className="px-4 py-2 border-b">
                                    <button onClick={handleBill} className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition">
                                        {item.buttonText}
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>


            </div>
        </>

    );
};

export default PayBill;