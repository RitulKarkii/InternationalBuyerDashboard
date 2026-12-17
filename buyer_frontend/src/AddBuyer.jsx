import { useState } from "react";
import Sidebar from './components/Sidebar';

function AddBuyer(){

    const [company_name , setCompanyName] =useState("");
    const [country, setCountry] = useState("");
    const [industry, setIndustry] = useState("");
    const [website, setWebsite] = useState("");
    const [contact_person, setContactPerson] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [source, setSource] = useState("");
    const [verification_status, setVerificationStatus] = useState("");
    const [business_status, setBusinessState] = useState("");

    async function handleSubmit(e){
        e.preventDefault();

        const buyerData = {
            company_name,
            country,
            industry,
            website,
            contact_person,
            email,
            phone,
            source,
            verification_status,
            business_status
        }

        try{
            const response = await fetch("http://127.0.0.1:8000/api/buyer",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                        "Accept":"application/json",
                    },
                    body:JSON.stringify(buyerData)
                }
            );

            const data = await response.json();
            console.log(data);
            if (response.ok) {
                console.log("Buyer added successfully", data);
                setCompanyName("");
                setCountry("");
                setIndustry("");
                setWebsite("");
                setContactPerson("");
                setEmail("");
                setPhone("");
                setSource("");
                setVerificationStatus("");
                setBusinessState("");
            } else {
                console.log("Validation errors:", data);
            }
        }
        catch(error){
            console.log(error);
        }
    }

    return(
        <>
        <div className="app-layout d-flex">
            <Sidebar/>

            <div className="w-100">
                <h1><center>Buyer Register</center></h1>

                <div className="container border border-2 w-50 rounded-3">

                    <form onSubmit={handleSubmit}>

                        <div className="input-group w-100 mt-3">
                            <input type="text" placeholder="Enter your companyName"
                            className="form-control" value={company_name}
                            onChange={(e)=>setCompanyName(e.target.value)}/>
                        </div>
                        
                        <div className="d-flex w-100 mt-3 gap-3">

                            <div className="input-group w-50">
                            <input type="text" placeholder="Enter your Coutry"
                            className="form-control" value={country}
                            onChange={(e)=>setCountry(e.target.value)}/>
                        </div>

                        <div className="input-group w-100">
                            <input type="text" placeholder="Enter your Industry"
                            className="form-control" value={industry}
                            onChange={(e)=>setIndustry(e.target.value)}/>
                        </div>

                        </div>

                        <div className="input-group w-100 mt-3">
                            <input type="url" placeholder="Enter your website (if Aviable)"
                            className="form-control" value={website}
                            onChange={(e)=>setWebsite(e.target.value)}/>
                        </div>

                        <div className="input-group w-100 mt-3">
                            <input type="text" placeholder="Enter your ContactPerson"
                            className="form-control" value={contact_person}
                            onChange={(e)=>setContactPerson(e.target.value)}/>
                        </div>

                        <div className="d-flex w-100 mt-3 gap-3">
                            <div className="input-group w-50">
                            <input type="email" placeholder="Enter your Email (if have)"
                            className="form-control" value={email}
                            onChange={(e)=>setEmail(e.target.value)}/>
                        </div>
                        <div className="input-group w-50">
                            <input type="tel" placeholder="Enter your Phone Number"
                            className="form-control" value={phone}
                            onChange={(e)=>setPhone(e.target.value)}/>
                        </div>
                        </div>

                        <div className="input-group w-100">
                            <select className="w-100 mt-3 form-control"
                            value={source} onChange={(e)=>setSource(e.target.value)}>
                                <option value="">Select Source</option>
                                <option value="API">API</option>
                                <option value="Manual">Manual</option>
                            </select>
                        </div>

                        <div className="input-group w-100">
                            <select className="w-100 mt-3 form-control"
                             value={verification_status} onChange={(e)=>setVerificationStatus(e.target.value)}>
                                <option value="">Select Verifiaction Status</option>
                                <option value="verified">Verified</option>
                                <option value="pending">Pending</option>
                            </select>
                        </div>

                        <div className="input-group w-100">
                            <select className="w-100 mt-3 form-control " value={business_status} onChange={(e)=>setBusinessState(e.target.value)}>
                                <option value="">Select Business Status</option>
                                <option value="new">New</option>
                                <option value="contacted">contacted</option>
                                <option value="interested">Interested</option>
                            </select>
                        </div>

                        <div className="mt-3 mb-3 d-flex justify-content-center p-2">
                            <button className="  border-0 rounded-3" style={{width:'40%',height:'40px',backgroundColor:'#2563EB'
                                ,color:'white'
                            }}>Add Buyer</button>
                        </div>
                         
                    </form>
                </div>
            </div>
        </div>
        
        
        </>
    );
}

export default AddBuyer;