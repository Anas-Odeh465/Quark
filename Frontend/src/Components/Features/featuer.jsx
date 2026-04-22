import company from '../../assets/pexels-pixabay-269077.jpg'
import companyTeam from '../../assets/pexels-olly-3931870.jpg'
import companyWork from '../../assets/pexels-pixabay-256219.jpg'
import { motion } from "framer-motion";
export default function Feature(){
    return(
        <div className="w-full space-y-4 mt-10">
            <div className="container mx-auto p-4 space-x-12 rounded-xl shadow-lg">
                <div className="flex flex-col justify-center items-center w-full h-full">

                    <div className="flex lg:flex-row flex-col justify-center items-center text-left">
                        <div className="p-2">
                            <img 
                                src={company} 
                                alt="QSM company" 
                                style={{clipPath: 'polygon(0 0, 100% 0, 87% 100%, 0% 100%)'}} 
                                className='
                                w-[500px] h-80 object-cover hover:scale-110 
                                transition-transform duration-300 ease-in-out' 
                            />
                        </div>
                        <div className="flex flex-col space-y-2 p-2 lg:w-2/5">
                            <h1 className="text-blue-600 lg:text-xl text-md font-bold">20 years of experience and progress</h1>
                            <p className="text-gray-500 text-md mt-2 ml-5">
                                Every day we increase our progress and achievements
                                to create a secure and reliable system. 
                                including the ability to manage 
                                the progress and improve the
                                performance of the system as required.
                                We strive to be the best in our field. 
                                We are committed to creating a system 
                                that is user-friendly, easy to understand, and secure.
                                Our company has a strong commitment to the
                                ethical use of technology and adherence to the 
                                highest standards of data protection.
                            </p>
                        </div>
                    </div>

                    <div className="flex lg:flex-row flex-col-reverse justify-center items-center text-left"> 
                        <div className="flex flex-col space-y-2 p-2 lg:w-2/5">
                            <h1 className="text-blue-600 lg:text-xl text-md font-bold">Our team is integrated and ready for the future</h1>
                            <p className="text-gray-500 text-md mt-2 ml-5">
                                Alway we will be ready for any challenge that 
                                needs to be made to the community to provide a 
                                better experience for you to improve your experience
                                with the community and improve your experience with 
                                the community members who will be available to help 
                                you improve your experience with the community members
                                who will be available to help you improve your 
                                experience with the community members  
                            </p>
                        </div>
                        <div className="p-2">
                            <img 
                                src={companyTeam} 
                                alt="QSM company" 
                                style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%, 17% 100%)'}} 
                                className='
                                w-[500px] h-80 object-cover hover:scale-110 
                                transition-transform duration-300 ease-in-out' 
                            />
                        </div>
                    </div>

                    <div className="flex lg:flex-row flex-col justify-center items-center text-left">
                        <div className="p-2">
                            <img 
                                src={companyWork} 
                                alt="QSM company" 
                                style={{clipPath: 'polygon(0 0, 100% 0, 87% 100%, 0% 100%)'}} 
                                className='
                                w-[500px] h-80 object-cover hover:scale-110 
                                transition-transform duration-300 ease-in-out' 
                            />
                        </div>
                        <div className="flex flex-col space-y-2 p-2 lg:w-2/5">
                            <h1 className="text-blue-600 lg:text-xl text-md font-bold">20 years of experience and progress</h1>
                            <p className="text-gray-500 text-md mt-2 ml-5">
                                Every day we increase our progress and achievements
                                to create a secure and reliable system. 
                                including the ability to manage 
                                the progress and improve the
                                performance of the system as required.
                                We strive to be the best in our field. 
                                We are committed to creating a system 
                                that is user-friendly, easy to understand, and secure.
                                Our company has a strong commitment to the
                                ethical use of technology and adherence to the 
                                highest standards of data protection.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}