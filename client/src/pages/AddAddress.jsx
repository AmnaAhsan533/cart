import {React, useEffect, useState} from 'react'
import {assets} from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

// input field component
const InputField = ({type, placeholder, name, handleChange, address})=>{
    return <input className='w-full py-2.5 px-2 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition'
        type={type} 
        placeholder={placeholder} 
        name={name} 
        onChange={handleChange} 
        value={address[name]} 
        required
        />
    }

const AddAddress = () => {

    const {axios, user, navigate} = useAppContext()

    const [address, setAddress] = useState({
        firstName: '',
        lastName: '', 
        email: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        phone: ''  
    })

    const handleChange = (e)=>{
        const {name, value} = e.target
        setAddress((prevAddress)=>({
            ...prevAddress,
            [name]: value
        }))
    }

    const onSubmitHandler = async (e)=>{
        try {
            const {data} = await axios.post('/api/address/add', {address})
            if(data.success){
                toast.success(data.message)
                navigate('/cart')

                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        if(!user) {
            navigate('/cart')
        }
    },[])
  return (
    <div className='mt-16 pb-16'>
        <p className='text-2xl md:text-3xl text-gray-500'>Add Shipping <span className='font-semibold text-primary'>Address</span></p>
        <div className='flex flex-col-reverse md:flex-row justify-between mt-10'>
            <div className='flex-1 max-w-md'>
                <form onSubmit={onSubmitHandler} className='space-y-3 mt-6 text-sm'>

                    <div className='grid grid-cols-2 gap-4'>
                        <InputField handleChange={handleChange} address={address} type='text' placeholder='First Name' name='firstName' />
                        <InputField handleChange={handleChange} address={address} type='text' placeholder='Last Name' name='lastName' />
                    </div>

                    <InputField handleChange={handleChange} address={address} type='email' placeholder='Email' name='email' />
                    <InputField handleChange={handleChange} address={address} type='text' placeholder='Street' name='street' />

                    <div className='grid grid-cols-2 gap-4'>
                        <InputField handleChange={handleChange} address={address} name='city' type='text' placeholder="City" />
                        <InputField handleChange={handleChange} address={address} type='text' placeholder='State' name='state' />
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <InputField handleChange={handleChange} address={address} name='zipCode' type='number' placeholder="Zip Code" />
                        <InputField handleChange={handleChange} address={address} type='text' placeholder='Country' name='country' />
                    </div>


                    <InputField handleChange={handleChange} address={address} type='text' placeholder='Phone' name='phone' />
                    
                    <button className='w-full mt-6 bg-primary text-white py-3 hover:bg-primary-dull transition cursor-pointer uppercase' type='submit'>Save Address</button>
                </form>
            </div>
            <img src={assets.add_address_iamge} className='md:mr-16 mb-16 md:mt-0' alt='add-address' />
        </div>
    </div>
  )
}

export default AddAddress