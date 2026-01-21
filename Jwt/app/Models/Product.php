<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'Product_Name',
        'Product_Description',
        'Product_Price',
        'Product_Image',
    ];
    public $timestamps = false;
    protected $casts = [
        'Product_Name' => 'string',
        'Product_Description' => 'string',
        'Product_Price' => 'integer',
        'Product_Image' => 'string',
    ];
}
