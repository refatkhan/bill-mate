import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const ForgetPass = () => {
    const { forgetPass } = use(AuthContext);
    const handleForget = (e) => {
        e.preventDefault();
        const email = e.target.email.value
        forgetPass(email)

    }
    return (
        <div className=' w-11/12 mx-auto flex flex-col md:flex-row justify-center items-center min-h-screen '>
            <div className='flex-1/2'>
                <img className='w-[60%] md:w-full mx-auto' src="https://i.ibb.co/0Rp5DR99/3275434.jpg" alt="forgetpass image" />
            </div>
            <div className='flex-1/2'>
                <h2 className='text-4xl font-semibold'>Forget Your Password ? </h2>
                <form onSubmit={handleForget} className='space-y-4 mt-8'>
                    <label className="block text-xl font-medium text-gray-700 mb-1">
                        Enter Your Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        className="input input-bordered w-full"
                        placeholder="test@example.com"
                    />
                    <button type='submit' className='btn bg-amber-300'>RESET PASSWORD</button>
                </form>
                <button className='btn mt-5 px-8 py-5'> <Link to="/login">Back To LogIN</Link></button >
            </div>
        </div>
    );
};

export default ForgetPass;