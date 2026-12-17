import { useEffect,useState } from "react";
import Sidebar from './components/Sidebar';

function AllBuyer(){

    const [Buyers, setBuyers] = useState([]);
    const [editBuyer, setEditBuyers] = useState(null);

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

    async function updateBuyer(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/updateBuyer/${editBuyer.id}`,
                {
                    method:"PUT",
                    headers:{
                        "content-type":"application/json"
                    },
                    body:JSON.stringify({
                        company_name:editBuyer.company_name,
                        country: editBuyer.country,
                        contact_person: editBuyer.contact_person,
                        source: editBuyer.source,
                        verification_status: editBuyer.verification_status,
                        business_status: editBuyer.business_status
                    })
                }
            );

            const data = await response.json();
            console.log(data);
            await getBuyers();
            setEditBuyers(null);
        }
        catch(error){
            console.log(error);
        }
    }

    async function handleDelete(id){
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/delete/${id}`,
                {
                method:"DELETE",
                }
        );

            const date = await response.json();
            setBuyers(Buyers.filter(item=>item.id !== id));
            console.log(data);
        }
        catch(error){
            console.log(error);
        }
    }

    return(
        <>
        <div className="app-layout d-flex">
            <Sidebar/>

            <div className="container">
                
                <table className="table table-hover table-bordered align-middle">
                    <thead>
                        <tr>
                            {/* <th>#</th> */}
                            <th>Company Name</th>
                            <th>Country</th>
                            <th>Contact Person</th>
                            <th>Source</th>
                            <th>Verificaion Status</th>
                            <th>Business Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                        {Buyers.map((item)=>
                        <tr key={item.id}>
                            {/* <td>{item.id}</td> */}
                            <td>{item.company_name}</td>
                            <td>{item.country}</td>
                            <td>{item.contact_person}</td>
                            <td>{item.source}</td>

                            <td>
                            <span style={{
                                color: item.verification_status === "verified" ? "green" : "orange",
                                backgroundColor: item.verification_status === "verified" ? "#D1FAE5" : "#FFEDD5",
                                padding: "5px 12px",
                                borderRadius: "50px",
                                display: "inline-block",
                                fontSize: "13px",
                                fontWeight: "500"
                            }}>
                                {item.verification_status}
                            </span>
                            </td>

                            <td>{item.business_status}</td>

                            <td>
                                <div className="d-flex gap-2">
                                    <button className="rounded-2 bg-success text-white border-0"
                                     onClick={()=>setEditBuyers(item)}>Edit</button>
                                    <button className="rounded-2 bg-danger text-white border-0"
                                     onClick={()=>handleDelete(item.id)}>Delete</button>
                                </div>
                            </td>
                        </tr>
                        )}
                        
                    </tbody>
                </table>

                {/* Edite form */}

                {editBuyer &&(
                    
                     <div style={{
                        position:'fixed',
                        top:'1px',
                        insert:0,
                        backgroundColor:"rgba(6, 27, 59, 0.55)",
                        display:'flex',
                        alignItems:'center',
                        justifyContent:'center',
                        zIndex:1050,
                        padding:"10px",
                     }}>
                        <form className="w-100" style={{maxWidth:'520px',maxHeight:'90vh', overflow:'auto',}}>
                        <h1>Update Buyer</h1>
                        <div className="input-group w-100 ">
                            <input type="text" placeholder="Enter your companyName"
                            className="form-control" value={editBuyer.company_name}
                            onChange={(e)=>setEditBuyers(
                                {...editBuyer,
                                    company_name:e.target.value})}/>
                        </div>
                        
                        <div className="d-flex w-100 mt-3 gap-3">

                            <div className="input-group w-100">
                            <input type="text" placeholder="Enter your Coutry"
                            className="form-control" value={editBuyer.country}
                            onChange={(e)=>setEditBuyers(
                                {...editBuyer,
                                country:e.target.value})}/>
                        </div>
                                <div className="input-group w-100 mt-3">
                                    <input type="text" placeholder="Enter your ContactPerson"
                                    className="form-control" value={editBuyer.contact_person}
                                    onChange={(e)=>setEditBuyers(
                                        {...editBuyer,
                                           contact_person: e.target.value})}/>
                                </div>
                        

                        </div>

                        <div className="input-group w-100">
                            <select className="w-100 mt-3 form-control"
                            value={editBuyer.source} onChange={(e)=>setEditBuyers(
                                {...editBuyer,
                                    source:e.target.value})}>
                                <option value="">Select Source</option>
                                <option value="API">API</option>
                                <option value="Manual">Manual</option>
                            </select>
                        </div>

                        <div className="input-group w-100">
                            <select className="w-100 mt-3 form-control"
                             value={editBuyer.verification_status} onChange={(e)=>setEditBuyers(
                                {...editBuyer,
                                    verification_status:e.target.value})}>
                                <option value="">Select Source</option>
                                <option value="verified">Verified</option>
                                <option value="pending">Pending</option>
                            </select>
                        </div>

                        <div className="input-group w-100">
                            <select className="w-100 mt-3 form-control " value={editBuyer.business_status} 
                            onChange={(e)=>setEditBuyers(
                                {...editBuyer,
                                    business_status:e.target.value})}>
                                <option value="">Select Source</option>
                                <option value="new">New</option>
                                <option value="contacted">contacted</option>
                                <option value="interested">Interested</option>
                            </select>
                        </div>

                        <div className="mt-3 mb-3 d-flex justify-content-center p-2 gap-2">
                            <button onClick={updateBuyer} className="  border-0 rounded-3" style={{width:'40%',height:'40px',backgroundColor:'#2563EB'
                                ,color:'white'
                            }}>Update Buyer</button>
                            <button className="  border-0 rounded-3" style={{width:'40%',height:'40px',backgroundColor:'#c40808'
                                ,color:'white'
                            }}>Cancel</button>
                        </div>
                         
                    </form>
                     </div>
                )}
               

            </div>
        </div>
        </>
    );
}

export default AllBuyer;