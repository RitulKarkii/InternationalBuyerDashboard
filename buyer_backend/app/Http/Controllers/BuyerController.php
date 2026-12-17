<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Buyer;

class BuyerController extends Controller
{
    public function buyer(Request $request){
        $request->validate([
            'company_name'=> 'required|string|max:255',
            'country'=>'required|string|max:100',
            'industry'=>'required|string|max:100',
            'website'=>'nullable|url',
            'contact_person'=>'required|string|max:255',
            'email'=>'nullable|email|max:255',
            'phone'=>'nullable|string|max:20',
            'source'=>'required|in:API,Manual',
            'verification_status'=>'required|in:verified,pending',
            'business_status'=>'required|in:new,contacted,interested'
        ]);

        $buyer = Buyer::create([
            'company_name'=>$request->company_name,
            'country'=>$request->country,
            'industry'=>$request->industry,
            'website'=>$request->website,
            'contact_person'=>$request->contact_person,
            'email'=>$request->email,
            'phone'=>$request->phone,
            'source'=>$request->source,
            'verification_status'=>$request->verification_status,
            'business_status'=>$request->business_status
        ]);

        return response()->json([
            'message'=>'buyer added successfully!',
            'data'=>$buyer
        ]);
    }

    public function getBuyer(){
        $data = Buyer::all();

        return response()->json($data);
    }

    public function updateBuyer(Request $request,$id){
        $buyer = Buyer::findOrFail($id);
        $request->validate([
            'company_name'=> 'required|string|max:255',
            'country'=>'required|string|max:100',
            'source'=>'required|in:API,Manual',
            'verification_status'=>'required|in:verified,pending',
            'business_status'=>'required|in:new,contacted,interested'
        ]);

        $buyer->company_name = $request->company_name;
        $buyer->country = $request->country;
        $buyer->contact_person = $request->contact_person;
        $buyer->source = $request->source;
        $buyer->verification_status = $request->verification_status;
        $buyer->business_status = $request->business_status;
        $buyer->save();

        return response()->json($buyer);

    }

    public function delete($id){
        $delete = Buyer::destroy($id);

        return response()->json($delete);
    }

    public function varifiedBuyer(){
        $buyers = Buyer::where('verification_status','verified')->get();

        return response()->json($buyers);
    }

    public function buyerStats()
{
    $apiBuyers = Buyer::where('source', 'API')->count();

    $manualBuyers = Buyer::where('source', 'Manual')->count();

    return response()->json([
        'apiBuyers' => $apiBuyers,
        'manualBuyers' => $manualBuyers
    ]);
}
}

