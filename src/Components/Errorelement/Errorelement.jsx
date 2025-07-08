import React from 'react';
import { useNavigate } from 'react-router';
import errorimage from '../../assets/errorpage.jpg'

const Errorelement = () => {
    const navigation = useNavigate();

  const backToHome = () => {
    navigation("/");
  };
    return (
       <div>
      <div className="flex flex-col justify-center items-center">
        <img className="w-[50%]" src={errorimage} alt="" />
        <button
          className="btn bg-[#00B3F3] text-black rounded-md"
          onClick={backToHome}
        >
          Back To Home
        </button>
      </div>
    </div>
    );
};

export default Errorelement;