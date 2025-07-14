import React from 'react';
import Banner from '../Banner/Banner';
import Sessions from '../Sessions/Sessions';
import FeaturedTutor from '../FeaturedTutor/FeaturedTutor';

const Home = () => {
    return (
        <>
            <Banner/>
            <Sessions/>
            <FeaturedTutor></FeaturedTutor>
        </>
    );
};

export default Home;