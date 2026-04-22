import searchIcon from '../../assets/loupe.png'
import Notifications from '../../assets/bell.png'
import ArrowHead from '../../assets/right-chevron.png'
import ArrowHead2 from '../../assets/right-chevron2.png'
import sflowChart from '../../assets/flowchart.png'
import sErDiagram from '../../assets/erd.png'
import sSequenceDiagram from '../../assets/icon_sequence.svg'
import sDBschema from '../../assets/network-connection.png'


import { 
    BotMessageSquare, BookTemplateIcon, FolderArchiveIcon, MinimizeIcon, MaximizeIcon,
    FileEditIcon, HomeIcon, HistoryIcon, BookMarkedIcon, FoldersIcon, LayoutTemplateIcon, 
    CableIcon, PlusIcon, TrashIcon, Share2Icon,
} from 'lucide-react';

import Tooltip from './tooltip';
import React, { useState, useRef} from 'react';

export default function Project(){

    /* (Navigation) popup menus */
    const [showNotificationMenu, setShowNotificationMenu] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [showPlanMenu, setShowPlanMenu] = useState(false);
    const [showSearchMenu, setShowSearchMenu] = useState(false);
    const [out, setOut] = useState(false);
    
    const NotificationMenuRef = useRef(null);
    const ProfileMenuRef = useRef(null);
    const PlanMenuRef = useRef(null);
    const SearchMenuRef = useRef(null);

    /* (SideBar) */
    const [focusButtonSide, setFocusButtonSide] = useState(true);
    const [showDocumentList, setShowDocumentList] = useState(false);
    const [MinimizeSideBar, setMinimizeSideBar] = useState(false);
    const [tooltipContent, setTooltipContent] = useState("");
    const [tooltipTempContent, settooltipTempContent] = useState("");
    const [tooltipMinimizeContent, settooltipMinimizeContent] = useState("");
    const [tooltipBTNpos, settooltipBTNpos] = useState("");
    const [showTooltip, setShowTooltip] = useState(false);
    const [tooltipPos, setTooltipPos] = useState({ left: 0, top: 0 });

    const  handleNotificationClickInside = () => {
        if(showNotificationMenu){
            setShowNotificationMenu(false);
        }
        else{
            setOut(false);
            setShowNotificationMenu(true);
        }
    };

    const  handleProfileClickInside = () => {
        if(showProfileMenu){
            setShowProfileMenu(false);
        }
        else{
            setOut(false);
            setShowProfileMenu(true);
        }
    };

    const  handlePlanClickInside = () => {
        if(showPlanMenu){
            setShowPlanMenu(false);
        }
        else{
            setOut(false);
            setShowPlanMenu(true);
        }
    };

    const  handleSearchClickInside = () => {
        if(showSearchMenu){
            setShowSearchMenu(false);
        }
        else{
            setOut(false);
            setShowSearchMenu(true);
        }
    };

    const handleClickOutside = (event) => {
        if(showNotificationMenu && !out && !NotificationMenuRef.current.contains(event.target)){
            setShowNotificationMenu(false);
        }
        if(showProfileMenu && !out && !ProfileMenuRef.current.contains(event.target)){
            setShowProfileMenu(false);
        }
        if(showPlanMenu && !out && !PlanMenuRef.current.contains(event.target)){
            setShowPlanMenu(false);
        }
        if(showSearchMenu && !out && !SearchMenuRef.current.contains(event.target)){
            setShowSearchMenu(false);
        }
    };

    const handleMouseEnter = (e, content) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltipPos({
          left: rect.right + 10,
          top: rect.top - 5 + rect.height / 2 - 10,
        });
        settooltipTempContent({
            left: rect.right + 10,
            top: rect.top - 28 + rect.height / 2 - 10,
        });
        settooltipMinimizeContent({
            left: rect.right + 25,
            top: rect.top - 5 + rect.height / 2 - 10,
        });
        settooltipBTNpos({
            left: rect.right - 2,
            top: rect.top - 9 + rect.height / 2 - 10,
        });
        setTooltipContent(content);
        setShowTooltip(true);
    };

    const handleMouseLeave = () => {
       setShowTooltip(false);
    };


    return(
        <div onClick={handleClickOutside} className="min-h-screen flex flex-col w-full bg-gray-100 select-none overflow-y-scroll ">

            {/* Header */}
            <div className="fixed z-10 top-0 left-0 right-0">
                <div className="bg-[rgb(29,32,36)] space-x-6 w-full h-auto flex flex-row justify-between items-center p-2">

                    {/*Section (1): Quark Logo */}
                    <a href="/">
                        <h1 className="hidden lg:flex text-4xl ml-5  text-white">
                            <span className=" first-letter:text-blue-600 first-letter:font-bold first-letter:inline-block first-letter:text-5xl">
                                Quark
                            </span>
                        </h1>
                        <h1 className="lg:hidden flex text-4xl ml-5 text-white ">
                            <span className="first-letter:text-blue-600 first-letter:font-bold first-letter:inline-block first-letter:text-5xl">
                                Q
                            </span>
                        </h1>
                    </a>

                     {/*Section (2): Search bar */}
                    <div className="hidden lg:flex lg:flex-row justify-between items-center bg-[rgb(47,49,53)]  border-1 border-gray-400 lg:w-[600px] w-[300px] h-8 rounded-sm p-2">
                        <input type="text" className="flex w-full h-8 text-gray-200 focus:outline-0 placeholder:text-gray-400 placeholder:text-sm" placeholder="Search Quark"/>
                        <img src={searchIcon} alt="search" className='flex w-7 h-7 rounded-md cursor-pointer  p-1.5 hover:bg-[#434952]' />
                    </div>

                    {/*Section (3): Notifications, plan, profile and search on small screen. */}
                    <div className="flex flex-row justify-center items-center space-x-2">

                        {/* Search bar **********************************************************************/}
                        <div onClick={handleSearchClickInside}  className="lg:hidden flex flex-row justify-between items-center  rounded-sm p-2">
                           <div className="relative group flex flex-col items-center hover:bg-[#282c33] p-2 rounded-md">
                                <img src={searchIcon} alt="search" className="w-6 h-6 cursor-pointer" />
                                <span 
                                    className="
                                        absolute text-center w-auto top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-2 text-sm
                                        text-white  rounded opacity-0 transition-opacity duration-300 group-hover:opacity-100 
                                        before:content-[' '] before:absolute before:-top-4 before:left-1/2 before:-translate-x-1/2
                                        before:border-8 before:border-transparent before:border-b-[#282c33] bg-[#282c33]
                                    "
                                >
                                    Search
                                </span>
                            </div>
                        </div>

                        {/* Search popup */}
                       <div  
                            ref={SearchMenuRef}
                            className={`
                                lg:hidden flex w-[215px] before:content-[' '] before:absolute before:-top-4 before:left-1/2 before:-translate-x-1/2
                                before:border-8 before:border-transparent before:border-b-[#ffffff] h-14 absolute top-15 right-12 mt-2 z-20 
                              bg-white shadow-xl ${showSearchMenu ? ' transition-all duration-300 ease-in-out  opacity-100 ' :
                                'transition-all duration-300 ease-in-out opacity-0 transform translate-y-[-10px] pointer-events-none'}
                            `}
                        >
                            <div className="flex justify-center items-center p-2 ml-1">
                                <input  
                                    type="text" 
                                    placeholder='Search anything' 
                                    className="
                                        focus:outline-0 border-1 border-blue-500
                                        placeholder:text-gray-400 placeholder:text-xs
                                        text-gray-500 text-md w-full h-10 p-2 rounded-md
                                    "
                                />
                            </div>
                        </div>

                        {/* Notifications **********************************************************************/}
                       <div  onClick={handleNotificationClickInside} className="relative group flex flex-col items-center hover:bg-[#282c33] p-2 rounded-md">
                            <img  src={Notifications} alt="Notifications" className="w-6 h-6 cursor-pointer" />
                            <span 
                                className="
                                   absolute text-center w-auto top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-2 text-sm
                                 text-white  rounded opacity-0 transition-opacity duration-300 group-hover:opacity-100 
                                   before:content-[' '] before:absolute before:-top-4 before:left-1/2 before:-translate-x-1/2
                                   before:border-8 before:border-transparent before:border-b-[#282c33] bg-[#282c33]
                                "
                            >
                                Notifications
                            </span>
                        </div>

                        {/* Notifications popup */}
                        <div  
                            ref={NotificationMenuRef}
                            className={`
                                lg:w-[370px] lg:mt-0 mt-2 w-[195px] before:content-[' '] before:absolute before:-top-4 before:left-1/2 before:-translate-x-1/2
                                before:border-8 before:border-transparent before:border-b-[#ffffff] h-50 absolute top-15 lg:right-10 right-0.5 z-20 
                              bg-white shadow-xl ${showNotificationMenu ? ' transition-all duration-300 ease-in-out  opacity-100 ' :
                                'transition-all duration-300 ease-in-out opacity-0 transform translate-y-[-10px] pointer-events-none'}
                            `}
                        >
                           <div className="flex lg:flex-row flex-col  justify-between items-baseline p-4">
                                <h3 className="text-gray-800 text-md ">Notifications</h3>
                                <h3 className="text-gray-400 text-sm cursor-pointer">Mark all as read</h3>
                           </div>

                           <hr className='w-full text-gray-300'/>

                           <div className="flex flex-col py-2 space-y-2 justify-center items-center mt-7">
                               <BotMessageSquare className="w-12 h-12 text-gray-300"/>
                               <p className="text-sm text-gray-400">All clear! No notifications yet.</p>
                           </div>
                        </div>

                        {/* Profile **********************************************************************/}
                        <div onClick={handleProfileClickInside}  className="relative flex flex-row justify-center items-center gap-2 lg:mr-5 mr-10">
                           <div className=" flex justify-center items-center font-bold text-black text-2xl rounded-full w-8 h-8 bg-blue-500 cursor-pointer group">
                                A
                                <span 
                                    className="
                                        absolute text-center lg:w-[200px] w-[100px] top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-2 text-sm
                                        text-white  rounded opacity-0 transition-opacity duration-300 group-hover:opacity-100 
                                        before:content-[' '] before:absolute before:-top-4 before:left-1/2 before:-translate-x-1/2
                                        before:border-8 before:border-transparent before:border-b-[#282c33] bg-[#282c33]
                                    "
                                >
                                  ANAS Gaming's account 
                                </span>
                            </div>
                       </div>

                       {/* Profile popup */}
                       <div  
                            ref={ProfileMenuRef}
                            className={`
                                w-[125px] before:content-[' '] before:absolute before:-top-4 before:left-1/2 before:-translate-x-1/2
                                before:border-8 before:border-transparent before:border-b-[#ffffff] h-27 absolute top-14 lg:right-30  lg:mt-2 mt-2 
                                -right-1.5 z-20  bg-white shadow-xl ${showProfileMenu ? ' transition-all duration-300 ease-in-out  opacity-100 ' :
                                'transition-all duration-300 ease-in-out opacity-0 transform translate-y-[-10px] pointer-events-none'}
                            `}
                        >
                            <div className="flex flex-col justify-center text-left ">
                                <a href="#" className="text-gray-700 text-sm hover:bg-gray-200 p-2">Anas Odeh</a>
                                <a href="#" className="text-gray-700 text-sm hover:bg-gray-200 p-2">Account settings</a>
                                <a href="#" className="text-gray-700 text-sm hover:bg-gray-200 p-2">Logout</a>
                            </div>  
                        </div>

                       {/* Plan **********************************************************************/}
                       <div onClick={handlePlanClickInside} className="hidden lg:flex flex-row w-auto justify-evenly items-center gap-2 p-2 border-1 rounded-md hover:bg-[#282c33] border-gray-400 h-9 mr-12  cursor-pointer">
                            <span className="text-gray-200 text-sm">Free plan</span>
                            <img src={ArrowHead} alt="arrow" className={showPlanMenu ? `w-4 h-4 transition-transform duration-500 ease-in-out rotate-90 ` : `w-4 h-4 transition-transform duration-500 ease-in-out`}/>
                       </div>

                       {/* Plan popup */}
                       <div ref={PlanMenuRef} 
                            className={`
                                w-[305px] hidden lg:flex before:content-[' '] before:absolute before:-top-4 before:left-1/2 before:translate-x-25
                                before:border-8 before:border-transparent before:border-b-[#ffffff] h-67 absolute top-15 lg:right-15  lg:mt-1 mt-2 
                                right-8 z-30  bg-white shadow-xl ${showPlanMenu ? ' transition-all duration-300 ease-in-out  opacity-100 ' :
                                'transition-all duration-300 ease-in-out opacity-0 transform translate-y-[-10px] pointer-events-none'}
                            `}
                        >
                            <div className="flex flex-col justify-center items-baseline text-left p-4">
                            <div className="flex felx-row justify-center text-left gap-4">
                                <span className="first-letter:text-blue-600   first-letter:font-bold first-letter:inline-block first-letter:text-2xl">
                                    Quark 
                                    <span className="text-gray-700 text-xs p-1 rounded-sm ml-2 bg-gray-100">
                                        FREE
                                    </span>
                                </span>
                            </div>
                            <h4 className="text-sm mt-5">Included in your plan</h4>
                            <div className="space-y-2 mt-3">
                                    <div className="flex flex-row justify-between gap-2 text-xs">
                                        <BookTemplateIcon className='w-4 h-4'/>
                                        Up to 60 objects per document
                                    </div>
                                    <div className="flex flex-row justify-between gap-2 text-xs">
                                        <FolderArchiveIcon className='w-4 h-4'/>
                                        Full access to basic templates
                                    </div>
                                    <div className="flex flex-row justify-between gap-2 text-xs">
                                        <FileEditIcon className='w-4 h-4'/>
                                        Up to 3 editable documents  ....
                                    </div>
                                </div>
                                <h4 className="text-xs text-gray-700 mt-5">Unlock premium features with an <strong>Individual plan.</strong></h4>
                                <buttton className="text-center mt-5 text-white text-md rounded-md bg-blue-600 w-full p-2 cursor-pointer hover:bg-blue-700">
                                    See premium features
                                </buttton>
                            </div>  
                        </div>
                    </div>
                </div>
            </div>
            {/* side bar **********************************************************************/}
            <div className={MinimizeSideBar ? 'fixed left-0 transition-all duration-300 transform ease-in-out w-[65px] h-screen bg-[#ffffff] border border-gray-300 ' :
                'fixed left-0 transition-all duration-300 transform ease-in-out w-[240px] h-screen bg-[#ffffff] border border-gray-300 '
            }> 
                <div className="flex flex-col w-full  h-full">

                    <div onMouseEnter={(e) => handleMouseEnter(e, 'New document')}
                        onMouseLeave={handleMouseLeave} className={MinimizeSideBar ? 'w-full p-2 ml-1 mt-18' : 'w-full p-2 ml-5 mt-20'}>
                        <button 
                            className={MinimizeSideBar ? 'flex flex-row justify-center items-center gap-2 text-center transition-all duration-300 transform ease-in-out text-white text-md rounded-md bg-blue-600 w-[40px] p-2 cursor-pointer shadow-md shadow-gray-600 hover:bg-blue-700' :
                                 "flex flex-row justify-center items-center gap-2 text-center transition-all duration-300 transform ease-in-out  text-white text-md rounded-md bg-blue-600 w-[180px] p-2  cursor-pointer shadow-md shadow-gray-500 hover:bg-blue-700"}
                        > {MinimizeSideBar ? (<PlusIcon />) : (<span className='flex flex-row justify-center items-center gap-2'><PlusIcon /> New document</span>)}   
                        </button>
                        {MinimizeSideBar && showTooltip && tooltipContent === "New document" && (
                            <Tooltip position={tooltipBTNpos}>
                                New document
                            </Tooltip>
                        )}
                    </div>
                    
                    <div style={{scrollbarWidth:'thin', msScrollbarShadowColor:'ButtonShadow', msScrollLimitXMax:'400px'}} className={MinimizeSideBar ? 'flex flex-col transition-all  duration-300 transform ease-in-out w-full h-[calc(100vh-80px)] xl:overflow-hidden -scroll-ml-12 scroll-smooth overflow-y-auto items-start space-y-1 p-2 overflow-x-hidden' :
                        'flex flex-col  scroll-smooth transition-all duration-300 transform ease-in-out w-full h-[calc(100vh-80px)] space-y-1 p-4' && showDocumentList ? 'flex flex-col  scroll-smooth transition-all duration-300 transform ease-in-out w-full h-[calc(100vh-80px)] space-y-1 p-4 overflow-y-auto overflow-x-hidden' : 
                        ' flex flex-col  scroll-smooth transition-all duration-300 transform ease-in-out w-full h-[calc(100vh-80px)] space-y-1 p-4 xl:overflow-hidden overflow-x-hidden overflow-y-auto'
                    }>
                        <div onMouseEnter={(e) => handleMouseEnter(e, 'Home')}
                             onMouseLeave={handleMouseLeave} className="flex flex-row w-full text-gray-700">
                            <div className={MinimizeSideBar ? 'relative group w-full mt-2 p-2 ml-1  text-gray-700 cursor-pointer rounded-md hover:bg-gray-200' : 
                                'flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200'
                            }>
                                {MinimizeSideBar ? (<HomeIcon className='w-6 h-6 '/>) : (<span className='flex flex-row justify-center items-center gap-2'><HomeIcon className='w-4 h-4 ml-2'/> Home</span>)}
                                {MinimizeSideBar && showTooltip && tooltipContent === "Home" && (
                                    <Tooltip position={tooltipPos}>
                                       Home
                                    </Tooltip>
                                )}
                            </div>
                        </div>
                        

                        <div onMouseEnter={(e) => handleMouseEnter(e, 'Recent')}
                             onMouseLeave={handleMouseLeave} className="flex flex-row w-full text-gray-700">
                            <div className={MinimizeSideBar ? ' w-full mt-2 p-2 ml-1 text-gray-700 cursor-pointer rounded-md hover:bg-gray-200' : 
                                'flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200'
                            }>
                                {MinimizeSideBar ? (<HistoryIcon className='w-6 h-6 '/>) : (<span className='flex flex-row justify-center items-center gap-2'><HistoryIcon className='w-4 h-4 ml-2'/> Recent</span>)}
                                {MinimizeSideBar && showTooltip && tooltipContent === "Recent" &&(
                                    <Tooltip position={tooltipPos}>
                                       Recent
                                    </Tooltip>
                                )}
                            </div>
                        </div>
                        

                        <div onMouseEnter={(e) => handleMouseEnter(e, 'Marked')}
                             onMouseLeave={handleMouseLeave} className="flex flex-row w-full text-gray-700">
                            <div className={MinimizeSideBar ? ' w-full mt-2 ml-1 p-2 text-gray-700 cursor-pointer rounded-md hover:bg-gray-200' : 
                                'flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200'
                            }>
                                {MinimizeSideBar ? (<BookMarkedIcon className='w-6 h-6 '/>) : (<span className='flex flex-row justify-center items-center gap-2'><BookMarkedIcon className='w-4 h-4 ml-2'/>Marked</span>)}
                                {MinimizeSideBar && showTooltip && tooltipContent === "Marked" &&(
                                    <Tooltip position={tooltipPos}>
                                       Marked 
                                    </Tooltip>
                                )}
                            </div>
                        </div>
                        

                        {MinimizeSideBar ? (
                        <div onMouseEnter={(e) => handleMouseEnter(e, 'Documents')}
                             onMouseLeave={handleMouseLeave} onClick={() => {setMinimizeSideBar(false) ; setShowDocumentList(true);}}className="flex flex-row w-full text-gray-700">
                            <div className={MinimizeSideBar ? ' w-full mt-2 ml-1 p-2 text-gray-700 cursor-pointer rounded-md hover:bg-gray-200' : 
                                'flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200'}>
                                {MinimizeSideBar ? (<FoldersIcon className='w-6 h-6 '/>) : (<span className='flex flex-row justify-center items-center gap-2'><FoldersIcon className='w-4 h-4 ml-2'/> Documents</span>)}
                                {MinimizeSideBar && showTooltip && tooltipContent === "Documents" &&(
                                    <Tooltip position={tooltipPos}>
                                       Documents
                                    </Tooltip>
                                )}
                            </div>
                        </div>
                        ) : (
                            <div className="flex flex-row w-full  text-gray-700">
                            <div className="flex flex-col w-full">
                                <div onClick={() => setShowDocumentList(!showDocumentList)} className="flex flex-row gap-2 justify-center items-center p-2 cursor-pointer rounded-md hover:bg-gray-200">
                                    <img src={ArrowHead2} alt="arrow"
                                        className={`w-4 h-4 -ml-12  transition-transform duration-200 ease-in-out ${showDocumentList ? 'rotate-90' : ''}`} />
                                    <FoldersIcon className='w-4 h-4 ' /><span className=''>Documents</span>
                                </div>
                                <div className={`flex flex-col justify-center items-start 
                                    ${showDocumentList ? 'opacity-100 transition-all duration-300 transform ease-in-out' : 'opacity-0 translate-y-[-10px] pointer-events-none'}`}>

                                   <div className={showDocumentList ? 'flex flex-col items-center justify-center ml-10  transition-all duration-300 transform ease-in-out  opacity-100': 'hidden'}>
                                        <div className="flex flex-row items-center p-2 cursor-pointer rounded-md hover:bg-gray-200">
                                            <FoldersIcon className='w-4 h-4 ml-4' /><span className='ml-2 text-xs'>My documents</span>
                                        </div>
                                        <div className="flex flex-row items-center gap-3 w-full p-2 cursor-pointer rounded-md hover:bg-gray-200">
                                            <TrashIcon className='w-4 h-4 ml-4' /><span className='text-xs'>Recycle Bin</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        )}

                        {/* Share with me */}
                        <div onMouseEnter={(e) => handleMouseEnter(e, 'Share my templates')}
                             onMouseLeave={handleMouseLeave} className="flex flex-row w-full text-gray-700">
                            <div className={MinimizeSideBar ? ' w-full mt-2 p-2 ml-1 text-gray-700 cursor-pointer rounded-md hover:bg-gray-200' : 
                                'flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200'
                            }>
                                {MinimizeSideBar ? (<Share2Icon className='w-6 h-6 '/>) : (<span className='flex flex-row justify-center items-center gap-2'><Share2Icon className='w-4 h-4 ml-2'/>Share my templates</span>)}
                                {MinimizeSideBar && showTooltip && tooltipContent === "Share my templates" &&(
                                    <Tooltip position={tooltipPos}>
                                       Share my templates
                                    </Tooltip>
                                )}
                            </div>
                        </div>
                       
                        {/* خط فاصل */}
                        <hr className="w-full text-gray-300 my-2" />

                        {/* قسم Discover */}
                        {MinimizeSideBar ? (
                            <div onMouseEnter={(e) => handleMouseEnter(e, 'Templates')}
                                 onMouseLeave={handleMouseLeave} className=" transition-all duration-300 transform ease-in-out ml-1">
                                <div className={MinimizeSideBar ? ' w-full mt-2 p-2  text-gray-700 cursor-pointer rounded-md hover:bg-gray-200' : 
                                    'flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200'
                                }>
                                    {MinimizeSideBar ? (<LayoutTemplateIcon className='w-6 h-6 '/>) : (<span className='flex flex-row justify-center items-center gap-2'><LayoutTemplateIcon className='w-4 h-4 ml-2'/> Templates</span>)}  
                                    {MinimizeSideBar && showTooltip && tooltipContent === "Templates" &&(
                                        <Tooltip position={tooltipTempContent}>
                                          Templates
                                        </Tooltip>
                                    )}
                                </div>
                                <div onMouseEnter={(e) => handleMouseEnter(e, 'Solutions')}
                                     onMouseLeave={handleMouseLeave}  className={MinimizeSideBar ? ' w-full mt-2 p-2  text-gray-700 cursor-pointer rounded-md hover:bg-gray-200' : 
                                    'flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200'
                                }>
                                    {MinimizeSideBar ? (<CableIcon className='w-6 h-6 '/>) : (<span className='flex flex-row justify-center items-center gap-2'><CableIcon className='w-4 h-4 ml-2'/>Solutions</span>)}
                                    {MinimizeSideBar && showTooltip && tooltipContent === "Solutions" &&(
                                        <Tooltip position={tooltipPos}>
                                           Solutions
                                        </Tooltip>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col  transition-all duration-300 transform ease-in-out w-full p-2">
                                <h1 className="text-2xl text-gray-700 ml-2">See more</h1>
                                <div onClick={() => setFocusButtonSide(!focusButtonSide)}
                                    className="flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200">
                                    <LayoutTemplateIcon className='w-4 h-4 ml-2' /> Templates
                                </div>
                                <div onClick={() => setFocusButtonSide(!focusButtonSide)}
                                    className="flex flex-row items-center w-full text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200">
                                    <CableIcon className='w-4 h-4 ml-2' /> Solutions
                                </div>
                            </div>
                        )}
                        

                        <hr className="w-full text-gray-300 my-2" />
                    </div>

                    {MinimizeSideBar ? (
                        <div onMouseEnter={(e) => handleMouseEnter(e, 'Maximize')}
                             onMouseLeave={handleMouseLeave} onClick={() => setMinimizeSideBar(!MinimizeSideBar)} className="flex flex-row ml-3.5 mr-2 mb-3 items-center text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200 transition-all duration-300 transform ease-in-out">
                            <MaximizeIcon  className='w-6 h-6'/>
                            {MinimizeSideBar && showTooltip && tooltipContent === "Maximize" &&(
                                <Tooltip position={tooltipPos}>
                                    Maximize
                                </Tooltip>
                            )}
                        </div>
                    ) : (
                        <div onMouseEnter={(e) => handleMouseEnter(e, 'Minimize')}
                             onMouseLeave={handleMouseLeave} onClick={() => setMinimizeSideBar(!MinimizeSideBar)} className="flex flex-row ml-40 mb-2 mr-5 justify-center  items-center text-gray-700 text-left gap-4 p-2 cursor-pointer rounded-md hover:bg-gray-200 transition-all duration-300 transform ease-in-out">
                            <MinimizeIcon  className='w-6 h-6'/>
                            {showTooltip && tooltipContent === "Minimize" &&(
                                <Tooltip position={tooltipMinimizeContent}>
                                    Minimize
                                </Tooltip>
                            )}
                        </div>
                    )}
                </div>
            </div>
             {/* Templates section **********************************************************************/}
             <div className={MinimizeSideBar ? 'flex flex-col h-full  justify-center p-2  ml-[65px]  mt-16   transition-all duration-300 transform ease-in-out':
                'flex flex-col h-full   justify-center text-left p-2 ml-[240px]  mt-16 transition-all duration-300 transform ease-in-out'
             }>
                <div  className="flex flex-row space-x-6  p-4 mt-3 rounded-md bg-white">
                    <button className="bg-white p-2 text-gray-700 text-xl border-1 border-gray-300 rounded-md cursor-pointer hover:bg-gray-100">Methodologies</button>
                    <button className="bg-white p-2 text-gray-700 text-2xl"></button>
                    <button className="bg-white p-2 text-gray-700 text-2xl"></button>
                    <button className="bg-white p-2 text-gray-700 text-2xl"></button>
                </div>
                <div className="flex flex-col justify-center space-y-2 p-4 bg-white mb-5 mt-5 rounded-md">
                    <h1 className="text-4xl text-gray-700">Common templates</h1>
                    <div  className="flex flex-row space-x-6 space-y-4 p-4  rounded-md">
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-12 py-2
                            ">
                            <h1 className="text-3xl items-start text-gray-700">Flow chart</h1>
                            
                            <img src={sflowChart} alt="Flow Chart" className={'w-30 h-30'}/>
                        </div> 
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-14 py-2 mb-4
                            ">
                            <h1 className="text-3xl items-start text-gray-700">ER diagram</h1>
                            
                            <img src={sErDiagram} alt="Flow Chart" className={'w-25 h-25 mb-4'}/>
                        </div> 
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-14 py-2 mb-4
                            ">
                            <h1 className="text-3xl items-start text-gray-700">Sequence diagram</h1>
                            
                            <img src={sSequenceDiagram} alt="Flow Chart" className={'w-40 h-25 mb-4'}/>
                        </div> 
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-14 py-2 mb-4
                            ">
                            <h1 className="text-3xl items-start text-gray-700">DB schema</h1>
                            
                            <img src={sDBschema} alt="Flow Chart" className={'w-25 h-25 mb-4'}/>
                        </div> 
                    </div>
                </div>

                <div className="flex flex-col justify-center space-y-2 p-4 bg-white rounded-md mb-5">
                    <h1 className="text-4xl text-gray-700">Project Management Methodologies</h1>
                    <div  className="flex flex-row space-x-6 space-y-4 p-4  rounded-md">
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-12 py-2
                            ">
                            <h1 className="text-3xl items-start text-gray-700">Flow chart</h1>
                            
                            <img src={sflowChart} alt="Flow Chart" className={'w-30 h-30'}/>
                        </div> 
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-14 py-2 mb-4
                            ">
                            <h1 className="text-3xl items-start text-gray-700">ER diagram</h1>
                            
                            <img src={sErDiagram} alt="Flow Chart" className={'w-25 h-25 mb-4'}/>
                        </div> 
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-14 py-2 mb-4
                            ">
                            <h1 className="text-3xl items-start text-gray-700">Sequence diagram</h1>
                            
                            <img src={sSequenceDiagram} alt="Flow Chart" className={'w-40 h-25 mb-4'}/>
                        </div> 
                        <div 
                            className="
                                flex flex-col justify-between text-center 
                                space-y-4 border border-gray-300
                                hover:border-gray-500 cursor-pointer 
                                rounded-md p-2 px-14 py-2 mb-4
                            ">
                            <h1 className="text-3xl items-start text-gray-700">DB schema</h1>
                            
                            <img src={sDBschema} alt="Flow Chart" className={'w-25 h-25 mb-4'}/>
                        </div> 
                    </div>
                </div>

                
                
             </div>
        </div>
    );
}