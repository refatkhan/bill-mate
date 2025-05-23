import React from 'react';

const CustomerReview = () => {
    return (
        <div>
            <h2>Reviews</h2>
            <section className="bg-gray-50 py-12">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-8">What Our Customers Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: "Ayesha R.", feedback: "The app is super easy to use. I can pay all my bills in seconds!" },
                            { name: "Tanvir H.", feedback: "Customer support is top-notch. Resolved my issue within minutes." },
                            { name: "Shafique K.", feedback: "Love the convenience of online transfers and card management." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-6 rounded-xl shadow text-left">
                                <p className="text-gray-700 mb-2">“{item.feedback}”</p>
                                <p className="font-semibold text-gray-800">– {item.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CustomerReview;