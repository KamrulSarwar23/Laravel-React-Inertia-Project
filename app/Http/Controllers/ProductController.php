<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Requests\ProductFormRequest;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::latest()->get()->map(fn($product) => [
              'id' => $product->id,
              'name' => $product->name,
              'description' => $product->description,
              'price' => $product->price,
              'featured_image' => $product->featured_image,
              'created_at' => $product->created_at->format('d M Y')
        ]);


        return Inertia::render('products/index', [
            'products' => $products
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('products/product-form');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductFormRequest $request)
    {

        try {
            $featuredImage = null;
            $featuredImageOriginalName = null;

            if ($request->file('featured_image')) {
                $featuredImage             = $request->file('featured_image');
                $featuredImageOriginalName = $featuredImage->getClientOriginalName();
                $featuredImage             = $featuredImage->store('products', 'public');
            }

            $product = Product::create([
                'name'                         => $request->name,
                'description'                  => $request->description,
                'price'                        => $request->price,
                'featured_image'               => $featuredImage,
                'featured_image_original_name' => $featuredImageOriginalName,
            ]);

            if ($product) {
                return redirect()->route('products.index')->with('success', 'Product created successfully.');
            }

            return redirect()->back()->with('error', 'Unable to create product. Please try again!');

        } catch (Exception $e) {
            Log::error('Product creation failed: ' . $e->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
         return Inertia::render('products/product-form', [
            'product' => $product,
            'isView' => true
         ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        return Inertia::render('products/product-form', [
            'product' => $product,
            'isEdit' => true
         ]);
    }

    /**
     * Update the specified resource in storage.
     */


    public function update(ProductFormRequest $request, Product $product)
{
    try {
        if ($product) {
            $product->name = $request->name;
            $product->description = $request->description;
            $product->price = $request->price;

            if ($request->file('featured_image')) {
                // Delete the previous image if it exists
                if ($product->featured_image && \Storage::disk('public')->exists($product->featured_image)) {
                    \Storage::disk('public')->delete($product->featured_image);
                }

                // Store the new image
                $featuredImage = $request->file('featured_image');
                $featuredImageOriginalName = $featuredImage->getClientOriginalName();
                $featuredImagePath = $featuredImage->store('products', 'public');

                $product->featured_image = $featuredImagePath;
                $product->featured_image_original_name = $featuredImageOriginalName;
            }

            if ($product->save()) {
                return redirect()->route('products.index')->with('success', 'Product updated successfully.');
            }

            return redirect()->back()->with('error', 'Unable to update product. Please try again!');
        }

        return redirect()->back()->with('error', 'Product not found!');

    } catch (Exception $e) {
        Log::error('Product update failed: ' . $e->getMessage());
        return redirect()->back()->with('error', 'An error occurred while updating the product.');
    }
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        try {
            if ($product) {

                if ($product->featured_image && \Storage::disk('public')->exists($product->featured_image)) {
                    \Storage::disk('public')->delete($product->featured_image);
                }

                $product->delete();

                return redirect()->route('products.index')->with('success', 'Product deleted successfully');
            }

            return redirect()->back()->with('error', 'Product not found.');

        } catch (Exception $e) {
            Log::error('Product deletion failed: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Unable to delete product. Please try again.');
        }
    }
}
