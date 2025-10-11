import { Button, Form, Input, InputNumber, Select } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import PhotoUploader from '../../components/ImageUploader';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router';
import { useGetProductByIdQuery, useUpdateProductMutation } from '../../redux/features/shop/shopApi';
import ColorPrefarence from './components/ColorPreferance';
import SizePrefarence from './components/SizePreferance';




const tagsOptions = [
    // Audience Type
    { label: 'Men', value: 'Men' },
    { label: 'Women', value: 'Women' },
    { label: 'Kids', value: 'Kids' },
    { label: 'Baby', value: 'Baby' },

    // Men's Fashion Styles
    { label: 'Men Casual', value: 'Men Casual' },
    { label: 'Men Formal', value: 'Men Formal' },
    { label: 'Men Street Style', value: 'Men Street Style' },
    { label: 'Men Sportswear', value: 'Men Sportswear' },
    { label: 'Men Party Wear', value: 'Men Party Wear' },
    { label: 'Men Lounge Wear', value: 'Men Lounge Wear' },
    { label: 'Men Ethnic', value: 'Men Ethnic' },

    // Women's Fashion Styles
    { label: 'Women Casual', value: 'Women Casual' },
    { label: 'Women Formal', value: 'Women Formal' },
    { label: 'Women Party Wear', value: 'Women Party Wear' },
    { label: 'Women Street Style', value: 'Women Street Style' },
    { label: 'Women Sportswear', value: 'Women Sportswear' },
    { label: 'Women Lounge Wear', value: 'Women Lounge Wear' },
    { label: 'Women Ethnic', value: 'Women Ethnic' },

    // Kids Fashion Styles
    { label: 'Kids Casual', value: 'Kids Casual' },
    { label: 'Kids Party Wear', value: 'Kids Party Wear' },
    { label: 'Kids Sportswear', value: 'Kids Sportswear' },
    { label: 'Kids Ethnic', value: 'Kids Ethnic' },

    // Baby Fashion Styles
    { label: 'Baby Casual', value: 'Baby Casual' },
    { label: 'Baby Party Wear', value: 'Baby Party Wear' },
    { label: 'Baby Sleepwear', value: 'Baby Sleepwear' },
    { label: 'Baby Ethnic', value: 'Baby Ethnic' },

    // Footwear Categories
    { label: 'Men Shoes', value: 'Men Shoes' },
    { label: 'Women Shoes', value: 'Women Shoes' },
    { label: 'Kids Shoes', value: 'Kids Shoes' },
    { label: 'Baby Shoes', value: 'Baby Shoes' },
    { label: 'Men Sneakers', value: 'Men Sneakers' },
    { label: 'Women Heels', value: 'Women Heels' },
    { label: 'Kids Sandals', value: 'Kids Sandals' },

    // Accessories
    { label: 'Men Bags', value: 'Men Bags' },
    { label: 'Women Bags', value: 'Women Bags' },
    { label: 'Men Watches', value: 'Men Watches' },
    { label: 'Women Watches', value: 'Women Watches' },
    { label: 'Men Sunglasses', value: 'Men Sunglasses' },
    { label: 'Women Sunglasses', value: 'Women Sunglasses' },
    { label: 'Jewelry', value: 'Jewelry' },

    // Electronics / Gadgets
    { label: 'Smartphones', value: 'Smartphones' },
    { label: 'Laptops', value: 'Laptops' },
    { label: 'Headphones', value: 'Headphones' },
    { label: 'Smartwatches', value: 'Smartwatches' },

    // Home & Living
    { label: 'Furniture', value: 'Furniture' },
    { label: 'Decor', value: 'Decor' },
    { label: 'Kitchenware', value: 'Kitchenware' },

    // Sports & Outdoors
    { label: 'Sports Equipment', value: 'Sports Equipment' },
    { label: 'Outdoor Gear', value: 'Outdoor Gear' },
];




const UpdateProductForm = () => {

   
    const navigate = useNavigate();
    const [updateProduct] = useUpdateProductMutation();
    const { id } = useParams()
    const { data, isLoading } = useGetProductByIdQuery(id)
     const [colors, setColors] = useState([]);
    const [size, setSize] = useState([]);
    const [image, setImage] = useState(null);



    const onFinish = async (values) => {

        const formData = new FormData();

        try {
            if (colors.length === 0 || size.length === 0) {
                toast.error('Please add color and size preferences');
            }  
                
            else {
                values.colors = colors;
                values.sizes = size;

                formData.append('data', JSON.stringify(values));
               if (image) {
                    formData.append('file', image);
               }
 
                const adding = await updateProduct({id:id, data:formData}).unwrap();

                if (adding?.status === 200) {
                    toast.success(adding?.message || 'Product added successfully');
                    navigate('/shop');
                }
            }
        } catch (error) {
            toast.error(error?.data?.message || 'failed to add product');
        }
    };

    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };

    const handleChange = value => {
        console.log(`selected ${value}`);
    };

    useEffect(() => {
    if (data?.data) {
        setColors(data.data.colors || []);
        setSize(data.data.sizes || []);
    }
}, [data]);


if(isLoading){
    return <div>Loading...</div>
}

    return (
        <div className='p-10 bg-[white] shadow-xl'>
            <Form
                initialValues={{
                    title: data?.data?.title || '',
                    gender: data?.data?.gender || 'unisex',
                    price: data?.data?.price || 0,
                    description: data?.data?.description || '',
                    tags: data?.data?.tags || [],
                }}
                onFinish={onFinish}
                layout='vertical'
                onFinishFailed={onFinishFailed}
                autoComplete="off"
            >

                <div className='grid grid-cols-3 gap-6'>
                    <Form.Item
                        label="Product Title"
                        name="title"
                        initialValue={data?.data?.title}
                        rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <Input placeholder='type product name...' style={{ padding: '8px', width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        label="Gender Category"
                        name="gender"

                        rules={[{ required: true, message: 'Please select gender category' }]}
                    >
                        <Select
                            defaultValue="Female"
                            style={{ height: '40px', width: '100%' }}
                            onChange={handleChange}
                            options={[
                                { value: 'male', label: 'Male' },
                                { value: 'female', label: 'Female' },
                                { value: 'unisex', label: 'Unisex' },
                            ]}
                        />
                    </Form.Item>


                    <Form.Item
                        label="Price ($)"
                        name="price"
                        style={{ width: '100%' }}
                        rules={[{ required: true, message: 'Please input product price' }]}
                    >
                        <InputNumber min={1} max={10000} defaultValue={150} style={{ width: '100%', height: '40px' }} />
                    </Form.Item>

                </div>

                <Form.Item
                    label="Description"
                    name="description"
                    style={{ width: '100%', marginTop: '10px' }}
                    rules={[{ required: true, message: 'Please input your description' }]}
                >
                    <TextArea rows={7} placeholder='type product name...' style={{ padding: '8px', width: '100%' }} />
                </Form.Item>

                <div className='grid grid-cols-3 gap-6 mt-10'>
                    <Form.Item
                        label="colors"
                        name="colors"
                        style={{ width: '100%' }}
                    //  rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <ColorPrefarence colors={colors} setColors={setColors} />
                    </Form.Item>

                    <Form.Item
                        label="size"
                        name="sizes"
                        style={{ width: '100%' }}
                    // rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <SizePrefarence size={size} setSize={setSize} />
                    </Form.Item>

                    <Form.Item
                        label="Tags"
                        name="tags"
                        style={{ width: '100%' }}
                        rules={[{ required: true, message: 'Please select product tags' }]}
                    >
                        <Select
                            mode="multiple"
                            allowClear
                            style={{ width: '100%' }}
                            placeholder="Please select"
                            onChange={handleChange}
                            options={tagsOptions}
                        />

                    </Form.Item>
                </div>

                {/* <Form.Item
                    label="image"
                    name="image"
                    style={{ width: '100%', marginTop: '10px' }}
                    // rules={[{ required: true, message: 'image is required' }]}
                > */}
                <PhotoUploader image={image} setImage={setImage} title='Attatch product photo' />
                {/* </Form.Item> */}

                <hr className='mt-12 text-gray-300' />
                <div className='flex gap-4 justify-end items-center mt-6'>
                    <button className='px-8 py-2 border border-gray-400 hover:bg-gray-100 rounded-4xl text-base cursor-pointer'>Cancel</button>
                    <button type='submit' className='px-10 py-2 rounded-4xl bg-[#C27F30] hover:bg-[#b87325] text-white text-base cursor-pointer'>Publish</button>
                </div>
            </Form>
        </div>
    );
};

export default UpdateProductForm;