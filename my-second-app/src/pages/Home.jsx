import reactLogo from './assets/react.svg'
const Home = () =>{
    return(
        <>
        <section className="mt-5">
            <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="text-primary">Welcome to React Routing</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perspiciatis asperiores corporis velit, odio neque nostrum repudiandae provident similique, odit autem, molestiae aut accusamus nobis quisquam iusto? Rerum sint illum porro!</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perspiciatis asperiores corporis velit, odio neque nostrum repudiandae provident similique, odit autem, molestiae aut accusamus nobis quisquam iusto? Rerum sint illum porro!</p>
                </div>
                <div className="col-md-6">
                    <img src={reactLogo} alt='logo' className='img-fluid'/>
                </div>
            </div>
        </div>
        </section>
        </>
    )
};
export default Home