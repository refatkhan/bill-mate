import React from "react";

const ContactUs = () => {
    return (
       <div className="bg-base-200">
         <div className="w-11/12 mx-auto px-4 py-10 text-gray-800 ">
            <h1 className="text-4xl font-bold mb-6 text-center text-indigo-600">
                Contact Us
            </h1>

            <p className="text-lg mb-6 text-center">
                Have questions, feedback, or need support? We'd love to hear from you.
                Reach out through the details below or send us a message.
            </p>

            <div className="mb-8 space-y-4">
                <div>
                    📧 <span className="font-medium">Email:</span>{" "}
                    <a href="mailto:support@billmate.com" className="text-indigo-500 underline">
                        support@billmate.com
                    </a>
                </div>
                
                <div>
                    🏢 <span className="font-medium">Address:</span> Daffodil Smart City, Birulia , Savar
                </div>
            </div>

            {/* Optional contact form layout */}
            <form className=" p-6 rounded-lg  space-y-4">
                <div>
                    <label className="block font-medium mb-1">Name</label>
                    <input
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-200"
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Email</label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-200"
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Message</label>
                    <textarea
                        placeholder="Your message..."
                        className="w-full px-4 py-2 border rounded-md h-32 resize-none focus:outline-none focus:ring focus:ring-indigo-200"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
                >
                    Send Message
                </button>
            </form>
        </div>
       </div>
    );
};

export default ContactUs;
