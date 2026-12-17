<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Buyer extends Model
{
    protected $fillable = [
        'company_name',
        'country',
        'industry',
        'website',
        'contact_person',
        'email',
        'phone',
        'source',
        'verification_status',
        'business_status'
    ];
}
