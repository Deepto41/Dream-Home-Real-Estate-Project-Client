import React from 'react';
import Slider from '../slider/Slider';
import Advertisement from './Advertisement';
import Latestuserreview from './Latestuserreview';
import FAQ from './FAQ';

const Home = () => {
    return (
        <div className='mb-8 mt-4 mx-auto w-11/12'>
           
            <Slider></Slider>
            <Advertisement></Advertisement>
            <Latestuserreview></Latestuserreview>
            <FAQ></FAQ>
        </div>
    );
};

export default Home;