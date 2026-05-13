import HomeImage from "../assets/images/flower.jpg";


const Home = () => {
    return(
        <>

        <section id="home" className="mt-4 mb-3">

        <div className="container">
            <div className="row">
                <div className="col-md-6 p-4 ">
                    <h1>Welcome To React Home Component</h1>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima perspiciatis architecto itaque? Deleniti adipisci autem iure, aspernatur excepturi dicta, temporibus tempore molestiae repellendus quidem minima deserunt! Suscipit repudiandae ut corporis!</p>
                
                </div>
                <div className="col-md-6">
                    <img className="img-fluid" src={HomeImage} alt="HomeImage"/>
                </div>
            </div>
        </div>
        </section>
        </>
    )
}

export default Home;