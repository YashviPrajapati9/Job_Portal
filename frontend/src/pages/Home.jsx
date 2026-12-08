function Home() {
    const ExploreJobs = ()=>{
        window.location.href = '/jobs' ;
    }
    return (
        <main className="home">
        <section className="hero">
            <h1>Build Your Career With Potenz</h1>

            <p>
                Explore career opportunities and experience your professional journey.
            </p>

            <button className="explore-button" onClick={ExploreJobs}>
                Explore Jobs 
            </button>
        </section>

        <section className="about">
            <h2>Why Join Us?</h2>
            <p> 
                Discover opportunities to learn and develop your skills and grow professionally.
            </p>
        </section>
        </main>
    );
}

export default Home;