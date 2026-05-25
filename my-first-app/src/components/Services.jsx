const Services = () => {
  return (
    <>
      <section class="mt-5">
        <div class="container">
          <div class="row">
            <div class="col-md-6 table-responsive">
              <h1>Our Services</h1>
              <table
                class="table table-sm table-dark table-striped table-hover table-bordered table-bordered border-danger">
                <thead>
                  <tr class="table-primary">
                    <th>#</th>
                    <th>First</th>
                    <th>Last</th>
                    <th>Handle</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>1</th>
                    <td>Mark</td>
                    <td>Otto</td>
                    <td>@mdo</td>
                  </tr>
                  <tr>
                    <th>2</th>
                    <td>Jacob</td>
                    <td>Thornton</td>
                    <td>@fat</td>
                  </tr>
                  <tr>
                    <th>3</th>
                    <td>John</td>
                    <td>Doe</td>
                    <td>@social</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="col-md-6">
              <h3> Forts</h3>
              <div class="accordion" id="accordionExample">
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button" type="button"
                      data-bs-toggle="collapse" data-bs-target="#collapseOne"
                      aria-expanded="true" aria-controls="collapseOne">
                    Forts in Maharashtra..!
                    </button>
                  </h2>
                  <div id="collapseOne" class="accordion-collapse collapse show"
                    data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                      Forts in Maharashtra are a symbol of the state’s rich history and heritage. Built by great rulers like<strong> Chhatrapati Shivaji Maharaj</strong>, these forts served as military strongholds and centers of administration. Famous forts such as Raigad, Pratapgad, Shivneri, Sinhagad, and Rajgad showcase the bravery, architecture, and strategic genius of the Maratha Empire.
                    </div>
                  </div>
                </div>
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button"
                      data-bs-toggle="collapse" data-bs-target="#collapseTwo"
                      aria-expanded="false" aria-controls="collapseTwo">
                      Shivnery Fort
                    </button>
                  </h2>
                  <div id="collapseTwo" class="accordion-collapse collapse"
                    data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                      Shivneri Fort, located near Junnar in Pune district, is one of the most important historical forts of Maharashtra. It is famous as the birthplace of Chhatrapati Shivaji Maharaj in 1630. Surrounded by strong walls, gates, and water reservoirs, the fort stands as a symbol of Maratha pride and strength. Visitors can see monuments like Shivaji Maharaj’s birthplace, temples, and ponds inside the fort. With its historical importance and scenic views of the Sahyadri hills, Shivneri Fort is a popular destination for history lovers and trekkers.
                    </div>
                  </div>
                </div>
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button"
                      data-bs-toggle="collapse" data-bs-target="#collapseThree"
                      aria-expanded="false" aria-controls="collapseThree">
                      Raygad Fort
                    </button>
                  </h2>
                  <div id="collapseThree" class="accordion-collapse collapse"
                    data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                      Raigad Fort, located in Raigad district of Maharashtra, was the capital of the Maratha Empire under Chhatrapati Shivaji Maharaj. In 1674, Shivaji Maharaj was coronated here as the Chhatrapati (King) of the Marathas. The fort is built on a hill about 2700 feet above sea level and is known for its strong architecture, grand gateways, and historical monuments like the Jagadishwar Temple, Queen’s Palace, and Shivaji Maharaj’s Samadhi (memorial). Raigad Fort stands as a proud reminder of Maratha glory and attracts thousands of tourists and history lovers every year.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services