import diagram from '../../assets/flow-diagram.png'
import schema from '../../assets/workflow.png'
import query from '../../assets/query.png'
import server from '../../assets/server.png'

export default function About() {
    const clip = {
        clipPath: "ellipse(80% 100% at 50% 100%)", 
    };

    return (
        <div style={clip} className="flex flex-col items-center justify-center p-8 bg-gray-100 mt-26  mb-20">
            <h1 className="text-gray-700 text-5xl">Quark Tool</h1>
            <div className="flex flex-row space-x-16 p-2 items-center justify-center text-gray-700 text-lg mt-4">
                <div className="flex flex-col justify-center items-center space-y-4 ">
                    <img onClick={(e) => window.location.href = '/project'} src={diagram} alt="Er diagram" className='bg-white py-3 px-3 rounded-sm shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-3'/>
                    <a href='/project'>Er diagram</a>
                </div>
                <div className="flex flex-col justify-center items-center space-y-4 ">
                    <img src={schema} alt="Er diagram" className='bg-white py-3 px-3 rounded-sm shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-3'/>
                    <span>Database schema</span>
                </div>
                <div className="flex flex-col justify-center items-center space-y-4 ">
                    <img src={query} alt="Er diagram" className='bg-white py-3 px-3 rounded-sm shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-3'/>
                    <span>Online mySQL</span>
                </div>
                <div className="flex flex-col justify-center items-center space-y-4 ">
                    <img src={server} alt="Er diagram" className='bg-white py-3 px-3 rounded-sm shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-3'/>
                    <span>Database connection</span>
                </div>
            </div>
            <h1 className="text-gray-800 text-5xl mt-20">Imagine having a wide range of works applications at your service.</h1>
            <p className="text-gray-600 text-center text-2xl mt-5">
                Is there something you'd like to improve? There's an app for that.
                 <br />
                Without any complexity or costs, all you need is a push of a button to start.
                <br /> <br />
                Each app simplifies a part of the process and empowers more people.
                <br /> 
                Imagine the impact it would have if everyone had the right tool for the job, with perfect integration and consolidation.
            </p>
        </div>
    );
}
