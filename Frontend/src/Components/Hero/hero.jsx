import {ArrowRight} from 'lucide-react'
export default function Hero(){
    return(
        <div className="felx justify-center items-center text-center w-full h-full">
            <div className="container mt-16 mx-auto flex flex-col items-center justify-center">
                <h1 className="text-6xl text-gray-800 font-bold">
                  Your entire work or study in one platform.
                </h1>
                <h2 className="text-4xl text-gray-700 p-2">
                    Free for developers, Low cost for individual business, Simple, High quality!
                </h2>
                <div className="flex flex-row space-x-6 mt-10">
                    <button className='flex flex-row gap-2 bg-gray-100 text-blue-700 rounded-md p-4 hover:bg-gray-200 cursor-pointer'>Start with plan <ArrowRight/></button>
                    <button className='bg-blue-700 text-white rounded-md p-4 hover:bg-blue-800 cursor-pointer'>Get started for free</button>
                </div>
            </div>
        </div>
    );
}