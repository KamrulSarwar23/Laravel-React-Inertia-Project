import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { CirclePlusIcon, Eye, SquarePen, Trash } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage Product',
        href: '/products',
    },
];

interface Product {
    id: number,
    name: string,
    description: string,
    price: number,
    featured_image: string,
    created_at: string
}

export default function Index({...props} : {products: Product[]}) {
    const {products} = props;
    const { flash } = usePage<{ flash?: { success?: string; error?: string } }>().props;
    const flashMessage = flash?.success || flash?.error;
    const [showAlert, setShowAlert] = useState(flash?.success || flash?.error ? true : false);

    useEffect(() => {
        if (flashMessage) {
            const timer = setTimeout(() => setShowAlert(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [flashMessage]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Product List" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

              {showAlert && flashMessage && (
                    <Alert
                        variant={'default'}
                        className={`${flash?.success ? 'bg-green-800' : flash?.error ? 'bg-red-800' : ''} ml-auto max-w-md text-white`}
                    >
                        <AlertDescription className="text-white">
                            {flash.success ? 'Success!' : 'Error!'} {''}
                            {flashMessage}
                        </AlertDescription>
                    </Alert>
                )}

                   {/* Add product button */}
                    <div className="ml-auto">
                        <Link
                            className="text-md flex cursor-pointer items-center rounded-lg bg-gray-700 px-4 py-2 text-white hover:opacity-90"
                            as="button"
                            href={route('products.create')}
                        >
                            <CirclePlusIcon className="me-2" /> Add Product
                        </Link>
                    </div>

                  <div className='overflow-x-auto rounded-lg border bg-white shadow-sm'>
                      <table className='w-full table-auto'>
                            <thead className='bg-gray-700 text-white'>
                               <tr>
                                 <th className='p-3 border'>#</th>
                                 <th className='p-3 border'>Name</th>
                                 <th className='p-3 border'>Description</th>
                                 <th className='p-3 border'>Price</th>
                                 <th className='p-3 border'>Featured Image</th>
                                 <th className='p-3 border'>Created Date</th>
                                 <th className='p-3 border'>Action</th>
                               </tr>
                            </thead>
                            <tbody>
                                {products.length > 0 ? (
                                    products.map((product, index) => (
                                        <tr key={product.id}>
                                            <td className='border px-4 py-2 text-center'>{index + 1}</td>
                                            <td className='border px-4 py-2 text-center'>{product.name}</td>
                                            <td className='border px-4 py-2 text-center'>{product.description}</td>
                                            <td className='border px-4 py-2 text-center'>{product.price}</td>
                                            <td className='border px-4 py-2 text-center'>
                                                <img
                                                    src={`/storage/${product.featured_image}`}
                                                    alt={product.featured_image}
                                                    className='h-16 w-16 object-cover mx-auto'
                                                />
                                            </td>
                                            <td className='border px-4 py-2 text-center'>{product.created_at}</td>
                                            <td className='border px-4 py-2 text-center'>
                                                <div className="flex justify-center items-center gap-2">
                                                    <Link
                                                        as='button'
                                                        className='bg-sky-600 text-white p-2 rounded-lg cursor-pointer'
                                                        href={route('products.show', product.id)}
                                                    >
                                                        <Eye size={18}/>
                                                    </Link>
                                                    <Link
                                                        as='button'
                                                        className='bg-gray-600 text-white p-2 rounded-lg cursor-pointer'
                                                        href={route('products.edit', product.id)}
                                                    >
                                                        <SquarePen size={18}/>
                                                    </Link>
                                                    <Button
                                                        onClick={() => {
                                                            if (confirm('Are you sure you want to delete this product?')) {
                                                                router.delete(route('products.destroy', product.id), {
                                                                    preserveScroll: true
                                                                });
                                                            }
                                                        }}
                                                        className='bg-red-800 text-white p-2 rounded-lg cursor-pointer'
                                                    >
                                                        <Trash size={18}/>
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="border px-4 py-2 text-center">
                                            No products found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                    </table>
                  </div>
            </div>
        </AppLayout>
    );
}
