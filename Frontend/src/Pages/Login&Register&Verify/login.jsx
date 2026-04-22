import { useState, useEffect} from 'react';
import {EyeIcon, EyeClosed } from 'lucide-react';
import {ValidateValues_2} from './validation';
import { LoginUser } from '../../server';
import bg from '../../assets/login and sign up background.png';
import google from '../../assets/google.png';

export default function Login(){
    const [error, setError] = useState({});
    const [eyes, setEyes] = useState(false);
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
    const [values, setValues] = useState({
        Email: '',
        Password: '',
    });


    const translation_Arabic = {
        Access : 'قم بالوصول إلى مستنداتك وقواعد البيانات وإدارتها من Quark.com',
        Email: 'البريد الإلكتروني',
        Password: 'كلمة المرور',
        Forgot: 'هل نسيت كلمة المرور؟',
        Login: "تسجيل الدخول",
        LoginWithGoogle: "تسجيل الدخول مع جوجل",
        CreateAccount: "إنشاء حساب؟",
    }
    
    const translation_English = {
        Access : 'Access and manage your documents and databases from Quark.com',
        Email: 'Email',
        Password: 'Password',
        Forgot: 'Forgot password?',
        Login: "Login",
        LoginWithGoogle: "Login with Google",
        CreateAccount: "Create account?",
    }

    const translations = language === "ar" ? translation_Arabic : translation_English;
    
    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr"; 
    }, [language]);
    
    const handleChange = (e) => {
        setValues(prev => ({...prev, [e.target.name]: e.target.value }));
    }

    const handleCreateAccount = (e) => {
       e.preventDefault();
       const Error = ValidateValues_2(values, language);
       setError(Error);
       console.log(Error)
       if(!Error){
         LoginUser(values)
         .then(response => {
            console.log(response)
            if(response === 'Login successful'){
                alert('Login successful');
                window.location.href = '/';
            }
         })
       }
       else{
         alert('Failed to login account!');
       }
    }

    return(
        <div className="min-h-screen mb-12">
            <img src={bg} className="h-screen w-screen fixed top-0 -z-10 bg-cover bg-center "/>

            <div className="flex justify-center items-center h-full mt-24 ">
                <div className="w-sm flex flex-col justify-center items-center bg-white rounded-md shadow-xl">

                    <a href="/" className="flex flex-row items-center justify-center mt-5">
                        <h1 className="text-5xl text-gray-900 font-sans first-letter:text-blue-600 first-letter:font-bold first-letter:text-6xl">
                            Quark
                        </h1>
                    </a>

                    <div className="py-4 px-4">
                        <div  className="flex justify-center items-center text-center text-gray-700 bg-blue-100 border-1 border-blue-300 rounded-md p-4">
                           {translations.Access}
                        </div>
                    </div>

                    <hr className='w-[200px]  text-gray-200'/>
                    
                    <div className="flex flex-col justify-center w-full  mt-4 p-4">    
                        <h1 className="text-2xl text-gray-600">{translations.Email}</h1>
                        <input autoComplete='billing email' name='Email' type="email" onChange={handleChange} maxLength={60} className="p-2 border-1 w-full border-gray-300 focus:outline-none rounded-lg" placeholder={translations.Email}/>
                        {error && error.Email && <span className="text-sm text-red-500 py-4">{error.Email}</span>}
                    </div>

                    <div className="flex flex-col justify-center w-full   p-4">
                        <div className="flex flex-row justify-between items-baseline">
                            <h1 className="text-2xl text-gray-600 ">{translations.Password}</h1>
                            <a className="text-xs text-blue-600 cursor-pointer hover:text-gray-800">{translations.Forgot}</a>
                        </div>
                        <div className="flex flex-row justify-between border-1 w-full items-center rounded-lg border-gray-300 ">
                                <input autoComplete='new-password' name='Password' type={eyes ? "text" : "password"} onChange={handleChange} maxLength={16} className="focus:outline-none w-full  p-2" placeholder={translations.Password}/>
                                {eyes ? (<EyeIcon className=' w-6 h-6 text-gray-600 mr-4 ml-4' onClick={(e) => {setEyes(false)}}/>) : (<EyeClosed className=' w-6 h-6 text-gray-600 mr-4 ml-4' onClick={(e) => {setEyes(true)}}/>)}
                            </div>
                        {error && error.Password && <span className="text-sm text-red-500 py-4">{error.Password}</span>}
                    </div>

                    <div className="flex flex-col justify-center items-center p-4 px-8 w-full">
                        <button 
                            onClick={handleCreateAccount} 
                            className={`w-full h-10 text-white font-bold bg-blue-500 shadow-md rounded-lg focus:outline-none hover:bg-blue-400 cursor-pointer`} 
                        >{translations.Login}</button>
                        <button 
                            className={`flex flex-row justify-center gap-4 items-center w-full h-10 text-gray-700 font-bold shadow-md rounded-lg focus:outline-none hover:bg-gray-100 cursor-pointer mt-4`} 
                        ><img src={google} alt="google logo" className='w-6 h-6' />{translations.LoginWithGoogle}</button>
                        <a href='/register' className="text-md text-blue-600 cursor-pointer hover:text-gray-800 mt-5">{translations.CreateAccount}</a>
                    </div>

                </div>
            </div>
        </div>
    );
}

