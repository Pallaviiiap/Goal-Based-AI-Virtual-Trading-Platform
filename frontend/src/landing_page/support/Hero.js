import React from 'react';

function Hero() {
    return (
        //    <div className='container-fluid' id='supporthero'>
        //         <div className='row p-5 mt-5 mb-5'>
        //             <h3>Support Portal</h3>
        //             <a href = "">Track Ticket</a>

        //         </div>
        //     </div>

        // <section className="container-fluid" id="supporthero">
        //     <div className=' p-5  ' id="supportwrapper">
        //         <h3 >Support Portal </h3>
        //         <a href="" style={{ color: "white" }}>Track Ticket</a>

        //     </div>

        //     <div className="row p-5 m-3">
        //         <div className="col-6 p-3">
        //             <h1 className="fs-3 mb-3">
        //                 Search for an answer or browse help topics <br/>to create a ticket
        //             </h1>
        //             <input className='mb-3'  placeholder="Eg. how do I activate F&O" />
        //             <br />
        //             <a href=""style={{ color: "white" }}>Track account opening</a>
        //             <a href="" style={{ color: "white" }}>Track segment activation</a>
        //             <a href="" style={{ color: "white" }}>Intraday margins</a>
        //             <a href="" style={{ color: "white" }}>Kite user manual</a>
        //         </div>
        //         <div className="col-6 p-3">
        //             <h1 className="fs-3 mb-3">Featured</h1>
        //             <ol className='mb-3'>
        //                 <li>
        //                     <a href="" className="mb-3 text-white" style={{ color: "white",  marginBottom: "5rem" }}>Current Takeovers and Delisting - January 2024</a>
        //                 </li>
        //                 <li>
        //                     <a href="" className="mt-3 text-white" style={{ color: "white",  marginBottom: "1rem" }}>Latest Intraday leverages - MIS & CO</a>
        //                 </li>
        //             </ol>
        //         </div>
        //     </div>
        // </section>



         <section className="container-fluid" id="supporthero">

            {/* Top section */}
            <div className="supportwrapper">
                <h3>Support Portal</h3>
                <a href="">Track Ticket</a>
            </div>

            {/* Main section */}
            <div className="row supportcontent">

                {/* Left column */}
                <div className="col-6">
                    <h1 className="fs-3 mb-3">
                        Search for an answer or browse help topics
                        <br />
                        to create a ticket
                    </h1>

                    <input
                        placeholder="Eg. how do I activate F&O"
                    />

                    <div className="supportlinks">
                        <a href="">Track account opening</a>
                        <a href="">Track segment activation</a>
                        <a href="">Intraday margins</a>
                        <a href="">Kite user manual</a>
                    </div>
                </div>

                {/* Right column */}
                <div className="col-6">
                    <h1 className="fs-3 mb-3">Featured</h1>

                    <ol>
                        <li>
                            <a href="">
                                Current Takeovers and Delisting - January 2024
                            </a>
                        </li>

                        <li>
                            <a href="">
                                Latest Intraday leverages - MIS & CO
                            </a>
                        </li>
                    </ol>
                </div>

            </div>
        </section>

    );
}

export default Hero;