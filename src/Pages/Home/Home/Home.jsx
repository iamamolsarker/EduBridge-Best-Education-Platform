import React from 'react';
import Banner from '../Banner/Banner';
import Sessions from '../Sessions/Sessions';
import FeaturedTutor from '../FeaturedTutor/FeaturedTutor';
import PlatformStats from '../Platform Stats/PlatformStats';

const Home = () => {
    return (
        <>
            <Banner/>
            <Sessions/>
            <FeaturedTutor/>
            <PlatformStats/>
        </>
    );
};

export default Home;