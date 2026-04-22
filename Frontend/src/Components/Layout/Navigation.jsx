import { MenuIcon, LanguagesIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import '@fontsource/roboto';

export default function NavBar(){
    const [menuOpen, setMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    const translation_Arabic = {
        Quark: "كوارك",
        Apps: "التطبيقات",
        community: "مجتمع كوارك",
        Prices: "الأسعار",
        Help: "المساعدة",
        Login: "تسجيل الدخول",
        Tryfree: "جرّب مجانًا",
    }

    const translation_English = {
        Quark: "Quark",
        Apps: "Apps",
        community: "Quark community",
        Prices: "Prices",
        Help: "Help",
        Login: "Log in",
        Tryfree: "Try free",
    }

    const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
    const translations = language === "ar" ? translation_Arabic : translation_English;
  
    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        localStorage.setItem("language", language);  
    }, [language]);


    const handleLanguageChange = (lng) => {
        setLanguage(lng);
    };

    const handleMenuToggle = () => {
        if(menuOpen){
            setMenuOpen(false);
        }
        else{
            setMenuOpen(true);
        }
    }

    useEffect(() => {
        const handleScroll = () => {
          if (window.scrollY > 0) {   
            setIsSticky(true);
          } else {
            setIsSticky(false);
          }
    
          if (window.scrollY > 350) {        
            setIsHidden(true);
          } else {
            setIsHidden(false);
          }
        };
    
        window.addEventListener('scroll', handleScroll);
    
        return () => {
          window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    
    return(
        <nav 
            className={`select-none
            relative left-0 right-0 top-0 h-20 
            transition-all duration-300 ease-in-out 
            ${isSticky ? 'sticky z-40 bg-white shadow-md' : 'relative'}
            ${isHidden ? 'opacity-0 transform translate-y-[-100px] pointer-events-none' : 'opacity-100 transform translate-y-0'}
            `}
        >
            <div className="container h-full mx-auto px-2">
                <div className="flex  justify-between items-center h-full">
                    <div className="flex justify-left items-center">
                        <a href="/" className=" ">
                            <h1 className="text-4xl text-gray-900 font-sans first-letter:text-blue-600 first-letter:font-bold first-letter:text-5xl">
                               Quark
                            </h1>
                        </a>
                    </div> 
                    <div className="hidden lg:flex items-center p-4 text-gray-600 space-x-8">
                        <a 
                            href="#" 
                            className="relative inline-block text-gray-500 p-2 group" 
                        >
                            {translations.Apps}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                        </a>

                        <a 
                            href="#" 
                            className="relative inline-block text-gray-500 p-2 group"
                            
                        >
                            {translations.community}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                        </a>

                        <a 
                            href="#" 
                            className="relative inline-block text-gray-500 p-2 group"
                            
                        >
                            {translations.Prices}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                        </a>

                        <a 
                            href="#" 
                            className="relative inline-block text-gray-500 p-2 group"
                           
                        >
                            {translations.Help}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                        </a> 
                       
                        <div className="flex justify-center px-4 py-2 items-center ">
                            <LanguagesIcon/>
                            <select
                                value={language}
                                onChange={(e) => handleLanguageChange(e.target.value)}
                                className="px-4 py-2 focus:outline-none cursor-pointer"
                                >
                                <option value="en">English</option>
                                <option value="ar">العربية</option>
                            </select>
                        </div>
                    </div>

                    
                    <div className='hidden lg:flex items-center p-4 text-gray-600 space-x-6'>
                       <a 
                            href="/login"
                            className="relative inline-block text-gray-500 p-2 group"
                            
                        >
                            {translations.Login}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                        </a>
                        <a 
                            href="#"
                            className='bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer text-white p-2 pl-6 pr-6'
                            
                        >
                            {translations.Tryfree}
                        </a>
                    </div>
                    <button onClick={handleMenuToggle} className="lg:hidden w-10 text-white focus:outline-none cursor-pointer">
                        <MenuIcon className=' text-gray-400 w-8 h-8'/>
                    </button>
                    <div 
                        className={`
                            container ${language === 'ar' ? 'lg:hidden w-[160px] absolute top-20 left-15 shadow-2xl bg-gray-50  transition-all duration-300 ease-in-out ' :
                                'lg:hidden w-[160px] absolute top-20 right-15 shadow-2xl bg-gray-50 transition-all duration-300 ease-in-out '
                            }
                            ${menuOpen ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-[-10px] pointer-events-none'}
                        `}
                    >
                        <div className="flex flex-col items-center text-center space-y-2">

                            <a href="#" className="w-full hover:text-blue-500 p-2 hover:bg-gray-200 hover:border-b-2 transition-transform duration-500 hover:translate-x-5">
                               {translations.Apps}
                            </a>

                            <a href="#" className="w-full hover:text-blue-500 p-2 hover:bg-gray-200 hover:border-b-2 transition-transform duration-500 hover:translate-x-5">
                               {translations.community}
                            </a>

                            <a href="#" className="w-full hover:text-blue-500 p-2 hover:bg-gray-200 hover:border-b-2 transition-transform duration-500 hover:translate-x-5">
                               {translations.Prices}
                            </a>

                            <a href="/login" className="w-full hover:text-blue-500 p-2 hover:bg-gray-200 hover:border-b-2 transition-transform duration-500 hover:translate-x-5">
                               {translations.Login}
                            </a>

                            <a href="#" className="w-full hover:text-blue-500 p-2 hover:bg-gray-200 hover:border-b-2 transition-transform duration-500 hover:translate-x-5">
                               {translations.Tryfree}
                            </a>

                            <div className='w-full hover:text-blue-500 p-2 hover:bg-gray-200 hover:border-b-2 transition-transform duration-500 hover:translate-x-5'>
                                <div className="flex justify-center px-4 py-2 items-center">
                                    <LanguagesIcon/>
                                    <select
                                        value={language}
                                        onChange={(e) => handleLanguageChange(e.target.value)}
                                        className="px-4 py-2 focus:outline-none"
                                        >
                                        <option value="en">English</option>
                                        <option value="ar">العربية</option>
                                    </select>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}