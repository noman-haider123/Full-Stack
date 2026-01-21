<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Exception;
use FileHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;

class ProductController extends Controller
{
    public function store(Request $request)
    {
        try {
            $validated  =  Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'description' => 'required|string',
                'price' => 'required|numeric|min:0',
                'image' => 'required|mimes:jpg,jpeg,png|max:2048',
            ]);
            if ($validated->fails()) {
                return response()->json([
                    'errors' => $validated->errors()->all(),
                    'status' => false
                ], 422);
            }
            if ($request->hasFile('image')) {
                $file = $request->file('image');
                $imagePath = FileHelper::UploadFile($file, 'products');
                Product::create([
                    'Product_Name' => $request->name,
                    'Product_Description' => $request->description,
                    'Product_Price' => $request->price,
                    'Product_Image' => asset('products/' . $imagePath),
                ]);
                return response()->json([
                    'message' => 'Product created successfully',
                    'status' => true
                ], 201);
            }
        } catch (Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'status' => false
            ], 500);
        }
    }
    public function index()
    {
        $products = Product::all();
        return response()->json([
            'products' => $products,
            'status' => true
        ], 200);
    }
    public function edit($id)
    {
        $product = Product::findOrFail($id);
        return response()->json([
            'product' => $product,
            'status' => true
        ], 200);
    }
    public function Update(Request $request, $id)
    {
        try {
            $validated  =  Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'description' => 'nullable|string',
                'price' => 'required|numeric|min:0',
                'image' => 'nullable|mimes:jpg,jpeg,png|max:2048',
            ]);
            if ($validated->fails()) {
                return response()->json([
                    'error' => $validated->errors()->all(),
                    'status' => false
                ], 422);
            }
            $product = Product::findOrFail($id);
            if ($request->hasFile('image')) {
                $file = $request->file('image');
                if (FileHelper::DeleteFile('products/' . basename($product->Product_Image))) {
                    $imagePath = FileHelper::UploadFile($file, 'products');
                }
                $product->Product_Image = asset('products/' . $imagePath);
            }
            $product->Product_Name = $request->name;
            $product->Product_Description = $request->description ?? $product->Product_Description;
            $product->Product_Price = $request->price;
            $product->save();
            return response()->json([
                'message' => 'Product Updated Successfully',
                'status' => true
            ], 201);
        } catch (Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'status' => false
            ], 500);
        }
    }
    public function destroy($id)
    {
        try {
            $product = Product::findOrFail($id);
            if (FileHelper::DeleteFile('products/' . basename($product->Product_Image))) {
                $product->delete();
                return response()->json([
                    'message' => 'Product Deleted Successfully',
                    'status' => true
                ], 200);
            }
        } catch (Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'status' => false
            ], 500);
        }
    }
}
