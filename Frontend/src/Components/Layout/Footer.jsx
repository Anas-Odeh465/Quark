export default function Footer(){
    return(
        <div className="relative bottom-0 left-0 right-0 w-full h-auto mt-20 bg-gray-50">
            <div className="container flex lg:flex-row flex-col lg:justify-between justify-center items-center lg:gap-10 lg:items-start lg:space-x-12 mx-auto">

                <div className="flex flex-row justify-evenly items-start lg:space-x-12 p-4 mx-auto gap-8 cursor-default">
                    <div className="flex flex-col justify-center items-center space-y-4 p-2">
                        <h1 className="text-xl font-bold text-gray-600 ">Company</h1>
                        <div className="flex flex-col justify-center space-y-2  text-left">
                            <a href="#" className="text-gray-600 hover:text-gray-500">Community</a>
                            <a href="#" className="text-gray-600 hover:text-gray-500">About us</a>
                            <a href="#" className="text-gray-600 hover:text-gray-500">Contact us</a>
                            <a href="#" className="text-gray-600 hover:text-gray-500">Careers</a>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center lg:items-start items-center space-y-4 p-2">
                        <h1 className="text-xl font-bold text-gray-600 lg:mr-0 mr-26">Support</h1>
                        <div className="flex flex-col justify-center space-y-2  text-left">
                            <a href="#" className="text-gray-600 hover:text-gray-500">Support Home</a>
                            <a href="#" className="text-gray-600 hover:text-gray-500">Contact Technical Support</a>
                        </div>
                    </div>
                </div>

                <div className="flex flex-row justify-between items-center lg:items-start lg:space-x-12 gap-8 p-4  mx-auto cursor-default">
                    <div className="flex flex-col justify-center items-center space-y-4 p-2">
                        <h1 className="text-xl font-bold text-gray-600 mr-3">Resources</h1>
                        <div className="flex flex-col justify-center space-y-2  text-left">
                            <a href="#" className="text-gray-600 hover:text-gray-500">Blog</a>
                            <a href="#" className="text-gray-600 hover:text-gray-500">Privacy Centre</a>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-center space-y-4 p-2">
                        <h1 className="text-xl font-bold text-gray-600 mr-3">Our Partners</h1>
                        <div className="flex flex-col justify-center space-y-2  text-left">
                            <a href="#" className="text-gray-600 hover:text-gray-500">Find a Partner</a>
                            <a href="#" className="text-gray-600 hover:text-gray-500">Partner Program</a>
                        </div>
                    </div>
                </div>

            </div>  

            <div className="flex flex-col justify-center items-center space-y-4 p-2">
                <a href="#" className="text-gray-600 hover:text-gray-500">Privacy policy</a>
                <a href="#" className="text-gray-600 hover:text-gray-500">Terms of service</a>
            </div>

            <div className="flex justify-center p-4 text-gray-600 cursor-default">
                Copyright &copy; {new Date().getFullYear()} QSM. All rights reserved.
            </div>

        </div>
    );
}
