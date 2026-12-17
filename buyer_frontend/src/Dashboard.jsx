import { useState,useEffect } from 'react';
import Sidebar from './components/Sidebar';
import BuyerCharts from './components/BuyerCharts';

function Dashboard() {

    const [Buyers, setBuyers] = useState([]);
    const [verifiedBuysers, setVarifiedBuyer] = useState([]);
    

    async function getBuyers(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/getBuyer");
            const data = await response.json();
            setBuyers(data);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        getBuyers();
    },[]);

    const totalBuyers = Buyers.length;

     async function getverifiedBuysers(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/varifiedBuyer");
            const data = await response.json();
            setVarifiedBuyer(data);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        getverifiedBuysers();
    },[]);

    const totalVarifiedBuyer = verifiedBuysers.length;



    return (
        <>
            <div className="app-layout d-flex">

                <Sidebar />

                <div className="w-100">

                    {/* Header */}
                    <div className="border border-2 p-3 w-100 d-flex justify-content-between align-items-center">

                        <div>Dashboard</div>

                        <div className="d-flex align-items-center gap-4">

                            <div className="input-group" style={{ minWidth: "280px" }}>
                                <input
                                    className="form-control border-start-0"
                                    type="text"
                                    placeholder="Search buyers, company, country..."
                                />
                            </div>

                            <div>
                                <span className="material-symbols-outlined">
                                    notifications
                                </span>
                            </div>

                            <div
                                className="border rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{ width: "40px", height: "40px" }}
                            >
                                one
                            </div>

                        </div>
                    </div>

                    {/* Dashboard Content */}
                    <div className="container-fluid p-4">

                        <div className="d-flex gap-2 justify-content-between">

                            <div className=" border border-1 text-center w-25 rounded-3">
                                Total Buyers
                                <div>{totalBuyers}</div>
                            </div>

                            <div className=" border border-1 text-center w-25 rounded-3">
                                Verified Buyers
                                <div>{totalVarifiedBuyer}</div>
                            </div>

                            <div className="border border-1 text-center w-25 rounded-3">
                                Countries Covered
                            </div>

                            <div className="border border-1 text-center w-25 rounded-3">
                                Potential Client
                            </div>

                        </div>

                    </div>

                    <div className="card shadow-sm p-3 w-50">
                      <h5>Buyers by Source</h5>
                      <BuyerCharts />
                  </div>

                </div>
            </div>
        </>
    );
}

export default Dashboard;
