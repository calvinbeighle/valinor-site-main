import React from 'react';
import { Activity } from 'lucide-react';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
      const navigate = useNavigate();
    return (
        <footer
            className="text-white py-12"
            style={{
                background: "radial-gradient(ellipse at top center, #1C002B 0%, #000000 60%)"
            }}
        >
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8">
                    



                </div>
                <div className='w-full flex justify-center items-center flex-col gap-y-5'>
                    <h2 className='text-xl font-semibold'>Ready to Boost your operation?</h2>
                    <Button
                     onClick={() => {
                        navigate('/contact');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    >Contact us</Button>
                </div>
                <div className="border-t border-white/20 mt-8 pt-8 text-center text-custom-grey text-sm">
                    <p className="font-semibold">&copy; 2024 Valinor Enterprises. All rights reserved. • Where automation meets excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
