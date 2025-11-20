    import InputError from '@/components/input-error';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import CustomTextarea from '@/components/ui/custom-textarea';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import { Button } from '@/components/ui/button';
    import AppLayout from '@/layouts/app-layout';
    import { type BreadcrumbItem } from '@/types';
    import { Head, Link, useForm } from '@inertiajs/react';
    import { LoaderCircle, MoveLeft } from 'lucide-react';



    export default function ProductForm({...props}) {

        const {product, isView, isEdit} = props;

    const {data, setData, post, processing, errors, reset} =  useForm({
            name: product?.name || '',
            description : product?.description || '',
            price: product?.price || '',
            featured_image : null as File | null,
            _method: isEdit ? 'PUT' : 'POST'
    });


    const  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();

            if (isEdit) {
                post(route('products.update', product.id), {
                forceFormData: true,
                onSuccess: () => reset()
            });
            } else{

                post(route('products.store'), {
                onSuccess: () => reset()
            });

            }



    }

    const handleFileuplaod = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setData('featured_image', e.target.files[0])
        }
    }

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: `${isView ? 'Show' : (isEdit ? 'Update' : 'Create')} Product`,
            href: route('products.create'),
        },
        ];

        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title={`${isView ? 'Show' : (isEdit ? 'Update' : 'Create')} Product`} />
                <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                    <div className='ml-auto'>

                        <Link className='text-md flex w-fit cursor-pointer items-center rounded-lg bg-gray-700 px-4 py-2 text-white hover:opacity-90' href={route('products.index')}> <MoveLeft/> Back to products</Link>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>{`${isView ? 'Show' : (isEdit ? 'Update' : 'Create')} Product`}</CardTitle>

                        </CardHeader>

                        <CardContent>
                            <form onSubmit={handleSubmit} className='flex flex-col gap-4' autoCapitalize='false' >
                                    <div className='grid gap-3'>
                                    <Label htmlFor="name">Product Name</Label>

                                        <Input
                                            value={data.name}
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Product Name"
                                            autoFocus
                                            tabIndex={1}
                                            onChange={(e) => setData('name', e.target.value)}
                                            disabled={isView || processing}

                                        />

                                        <InputError message={errors.name}/>
                                    </div>

                                    <div className='grid gap-3'>
                                    <Label htmlFor="description">Product Description</Label>

                                        <CustomTextarea  disabled={isView || processing}  value={data.description} autoFocus rows={4} tabIndex={2} name='description' id='description' placeholder='Product Description'  onChange={(e) => setData('description', e.target.value)}/>

                                        <InputError message={errors.description}/>
                                    </div>

                                    <div className='grid gap-3'>
                                    <Label htmlFor="price">Product Price</Label>

                                        <Input
                                        value={data.price}
                                            id="price"
                                            name="price"
                                            type="text"
                                            placeholder="Product Price"
                                            autoFocus
                                            tabIndex={3}
                                            onChange={(e) => setData('price', e.target.value)}
                                            disabled={isView || processing}
                                        />

                                        <InputError message={errors.price}/>
                                    </div>

                                {
                                    !isView && (
                                        <div className='grid gap-3'>
                                    <Label htmlFor="featured_image">Product Featured Image</Label>

                                        <Input
                                            value=""
                                            id="featured_image"
                                            name="featured_image"
                                            type="file"
                                            placeholder="Product Featured Image"
                                            autoFocus
                                            onChange={handleFileuplaod}
                                            tabIndex={4}
                                            disabled={isView || processing}

                                        />

                                    <InputError message={errors.featured_image}/>
                                    </div>
                                    )
                                }

                            { isEdit  &&

                            <img src={`/storage/${product.featured_image}`} alt={product.featured_image} className='h-30 w-25 object-cover '/>

                                }

                                { isView  &&

                            <img src={`/storage/${product.featured_image}`} alt={product.featured_image} className='h-30 w-25 object-cover '/>

                                }

                                {
                                !isView  &&  (
                                        <Button
                                    type="submit"
                                    className="mt-4 w-fit cursor-pointer"
                                    tabIndex={4}
                                    data-test="login-button"
                                >

                                {processing && <LoaderCircle/> }

                                {processing ? (isEdit ? 'Updating...' : 'Creating....') : isEdit ? 'Update Product' : 'Create Product' }
                                </Button>
                                    )
                                }

                            </form>
                        </CardContent>
                    </Card>

                </div>
            </AppLayout>
        );
    }
