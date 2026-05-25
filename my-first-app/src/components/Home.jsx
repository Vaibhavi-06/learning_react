import HomeImage from "../assets/images/flower.jpg";
import style from "../components/Home.module.css";

const headingColor = {
    color:"red",
    backgroundColor:"aqua",
    fontSize:50
}
const Home = () => {

    const paraColor = {
        color:"red",
        border:"3px solid blue",
        padding:"10"
    }
    return(
        <>

        <section id="home" className="mt-5 mb-3">

        <div className="container mt-5">
            <div className="row mt-4">
                <div className="col-md-6 p-4 ">
                    <h1 className="t_shadow">Welcome To React Home Component</h1>
                    <h2 style={{color:"blue",backgroundColor:"yellow",fontSize:"50px"}}>Hello its Inline CSS</h2>
                    <h3 style={headingColor}>I love Tea</h3>
                    <h5 className={style.heading5}>Todays Match RCB vs KKR</h5>
                    <p style={paraColor}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima perspiciatis architecto itaque? Deleniti adipisci autem iure, aspernatur excepturi dicta, temporibus tempore molestiae repellendus quidem minima deserunt! Suscipit repudiandae ut corporis!</p>
                
                </div>
                <div className="col-md-6 p-4">
                    <img className="img-fluid" src={HomeImage} alt="HomeImage"/>
                </div>
            </div>
        </div>
        </section>
        </>
    )
}

export default Home