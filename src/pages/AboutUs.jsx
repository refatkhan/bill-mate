import React from "react";
import { Helmet } from "react-helmet-async";

const AboutUs = () => {
    return (
        <>
        <Helmet>
            <title>
                About Us
            </title>
        </Helmet>
            <div className="max-w-4xl mx-auto px-4 py-10 text-gray-800">
                <h1 className="text-4xl font-bold mb-6 text-center text-indigo-600">
                    About Us
                </h1>

                <p className="text-lg mb-4">
                    Welcome to <span className="font-semibold text-indigo-500">Bill Mate</span> –
                    your smart, simple, and secure solution to stay on top of your bills.
                </p>

                <p className="text-lg mb-4">
                    We built this application as part of our <strong>Daily Basis</strong> to solve a real-life
                    problem: managing bills efficiently and without stress. Whether you're handling utility
                    payments, subscriptions, or other recurring charges, Marigold Bill Manager keeps everything
                    organized in one place.
                </p>

                <div className="mt-6">
                    <h2 className="text-2xl font-semibold mb-4 text-indigo-600">🔧 What We Offer:</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li>
                            🔐 <strong>Secure Authentication</strong> – Powered by Firebase Authentication to ensure your account is safe.
                        </li>
                        <li>
                            📅 <strong>Bill Tracking</strong> – Easily add, edit, and view your bills with due dates and amounts.
                        </li>
                        <li>
                            💰 <strong>Balance Management</strong> – Your personal balance is stored securely per account.
                        </li>
                        <li>
                            📱 <strong>Responsive Design</strong> – Use it on mobile, tablet, or desktop.
                        </li>
                        <li>
                            🧑‍💼 <strong>User-Friendly Interface</strong> – Clean design and smooth navigation.
                        </li>
                    </ul>
                </div>

                <div className="mt-8">
                    <h2 className="text-2xl font-semibold mb-4 text-indigo-600">🚀 Our Mission</h2>
                    <p className="text-lg">
                        To create a reliable and user-centric tool that helps people take control of their
                        personal finances and reduce the stress of managing bills.
                    </p>
                </div>

                <p className="mt-8 text-lg">
                    We hope you enjoy using <span className="font-semibold text-indigo-500">Bill Mate</span> as much as we enjoyed building it!
                </p>
            </div>
        </>
    );
};

export default AboutUs;
