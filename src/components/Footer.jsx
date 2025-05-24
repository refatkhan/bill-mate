import { Link } from "react-router";

const Footer = () => {
  return (
    <div className="bg-base-200 p-10">
         <footer className=" w-11/12 mx-auto footer footer-horizontal footer-center text-base-content rounded ">
      <nav className="grid grid-flow-col gap-4">
        <Link to="/about" className="link link-hover">About us</ Link>
        <Link to="/contact-us" className="link link-hover">Contact</Link>
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-4 items-center">
          <h4>Pay With </h4>
          <div className="flex flex-wrap justify-center gap-1">
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/visa.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/master.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/amex.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/bkash.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/nagad.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/upay2.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/rocket.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/bankasia.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/BRAC_Bank_Logo.jpg" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/city_logo.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/dbbl.png" alt="" />
            <img className="w-15" src="https://ekpay.gov.bd/assets/newDesigns/banks/tap.png" alt="" />
          </div>
        </div>
      </nav>
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by BillMate Ltd
        </p>
      </aside>
    </footer>
    </div>
  );
};
export default Footer;
