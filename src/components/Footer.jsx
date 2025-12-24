import React from 'react';
import Twitter from '../assets/twitter-x.png'
import LinkedIn from '../assets/linked-in.png'
import Facebook from '../assets/facebook.png'
import Mail from '../assets/mail.png'
import Container from './Container';

const Footer = () => {
    return (
        <div className='bg-black text-white pt-16'> 
            <Container>
                <div className='grid lg:grid-cols-12 gap-12 place-content-center pb-16 border-b-1 border-gray-600  text-center lg:text-left'>
                    <div className='col-span-full lg:col-span-3'>
                        <h1 className='text-2xl font-bold mb-4'>CS — Ticket System</h1>
                        <p className='text-[#A1A1AA] text-base'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                    </div>
                    <div className='col-span-full lg:col-span-2'>
                        <h3 className='mb-4 text-xl font-medium'>Company</h3>
                        <ul className='text-[#A1A1AA] space-y-2'>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Our Mission</a></li>
                            <li><a href="#">Contact Sale</a></li>
                        </ul>
                    </div>
                    <div className='col-span-full lg:col-span-2'>
                        <h3 className='mb-4 text-xl font-medium'>Services</h3>
                        <ul className='text-[#A1A1AA] space-y-2'>
                            <li><a href="#">Products & Services</a></li>
                            <li><a href="#">Customer Stories</a></li>
                            <li><a href="#">Download Apps</a></li>
                        </ul>
                    </div>
                    <div className='col-span-full lg:col-span-2'>
                        <h3 className='mb-4 text-xl font-medium'>Information</h3>
                        <ul className='text-[#A1A1AA] space-y-2'>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                            <li><a href="#">Join Us</a></li>
                        </ul>
                    </div>
                    <div className='col-span-full lg:col-span-3'>
                        <h3 className='mb-4 text-xl font-medium'>Social Links</h3>
                        <ul className='text-[#A1A1AA] space-y-4'>
                            <li><a className='flex justify-center lg:justify-start gap-3' href="#"><img className='w-[25px] h-[25px]' src={Twitter} alt="" /> @CS — Ticket System</a></li>
                            <li><a className='flex justify-center lg:justify-start gap-3' href="#"><img className='w-[25px] h-[25px]' src={LinkedIn} alt="" /> @CS — Ticket System</a></li>
                            <li><a className='flex justify-center lg:justify-start gap-3' href="#"><img className='w-[25px] h-[25px]' src={Facebook} alt="" /> @CS — Ticket System</a></li>
                            <li><a className='flex justify-center lg:justify-start gap-3' href="#"><img className='w-[25px] h-[25px]' src={Mail} alt="" /> support@cst.com</a></li>
                        </ul>
                    </div>
                </div>

                <div className='py-7 text-[#FAFAFA]'>
                    <p className='text-center'>© 2025 CS — Ticket System. All rights reserved.</p>
                </div>


            </Container>
        </div>
    );
};

export default Footer;