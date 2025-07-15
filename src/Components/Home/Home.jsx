import React from 'react';
import Slider from '../slider/Slider';
import Advertisement from './Advertisement';

const Home = () => {
    return (
        <div className='mb-8'>
            <h2 className='font-bold text-2xl text-center text-black'>This is Home</h2>
            <Slider></Slider>
            <Advertisement></Advertisement>
        </div>
    );
};

export default Home;