import { Helmet } from "react-helmet-async";
import { useLoaderData } from "react-router";
import Banner from "../components/Banner";
import UserCard from "../components/UserCard";
import CustomerReview from "../components/CustomerReview";

const Home = () => {
  const data = useLoaderData();
  return (
    <>
      <Helmet>
        <title> Home </title>
      </Helmet>
      <Banner />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-10 text-purple-700">
            Service We Provide
          </h2>
        
          <UserCard items={data} />
        </div>
      </section>
      <CustomerReview/>
    </>
  );
};
export default Home;
