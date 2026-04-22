import { AlertCircleIcon, CheckCircleIcon, EyeIcon, EyeClosed } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import ValidateValues from './validation';
import bg from '../../assets/login and sign up background.png';
import google from '../../assets/google.png';
import { createAccount } from '../../server';

function message(messageState, messageType, email){
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
    
    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    }, [language]);

    if(messageType === 'error'){
        setTimeout(() => window.location.href = '/login' , 3000);
    }else if(messageType === 'success'){
        setTimeout(() => window.location.href = `/verifyAccount?email=${encodeURIComponent(email)}` , 3000);
    }else if(messageType === 'alert'){
        setTimeout(() => window.location.href = `/verifyAccount?email=${encodeURIComponent(email)}` , 3000);
    }
    return(
        <div>
            {messageState && (
            <div className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-[500px] h-52 shadow-2xl bg-white flex items-center justify-center p-4 `}>
                <div className="flex flex-row gap-5 justify-center items-center text-lg text-gray-800 ">
                    {messageType === 'alert' ? (<AlertCircleIcon className='text-orange-600 w-13 h-13 '/>) :
                     messageType === 'success' ? (<CheckCircleIcon className='text-green-600 w-13 h-13'/>) :
                     messageType === 'error' ? (<AlertCircleIcon className='text-red-600 w-13 h-13'/>): ''}  
                    {messageState}
                </div>
            </div>
            )}
        </div>
    );
}

export default function Register(){
    const buttonREF = useRef(); const checkbox1  = useRef(); const checkbox2 = useRef();
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
    const [messageState, setMessageState] = useState(""); 
    const [messageType, setMessageType] = useState("");
    const [error, setError] = useState({});
    const [eyes, setEyes] = useState(false);
    const [values, setValues] = useState({
        UserName: '',
        Email: '',
        Password: '',
        ConfirmPassword: '',
    });

    const translation_Arabic = {
        Access : 'قم بالوصول إلى مستنداتك وقواعد البيانات وإدارتها من Quark.com',
        userName: 'اسم المستخدم',
        Email: 'البريد الإلكتروني',
        Password: 'كلمة المرور',
        ConfirmPassword: ' تأكيد كلمة المرور',
        CreateAccount: "إنشاء حساب",
        CreateAccountWithGoogle: "إنشاء حساب مع جوجل",
        AlreadyHaveAccount: "لديك حساب بالفعل؟",
        accountExists: 'حساب المستخدم موجود بالفعل',
        accountExists_but_NotVerifyed: 'حساب المستخدم موجود بالفعل ولكن يجب التحقق منه. تحقق من بريدك الإلكتروني للحصول على رمز التحقق الجديد',
        succesful: 'تم إنشاء حساب المستخدم بنجاح. تحقق من بريدك الإلكتروني للحصول على رمز التحقق.',
        unkownError: 'حساب المستخدم موجود بالفعل أو حدث خطأ ما!'
    }
    
    const translation_English = {
        Access : 'Access and manage your documents and databases from Quark.com',
        userName: 'Username',
        Email: 'Email',
        Password: 'Password',
        ConfirmPassword: 'Confirm Password',
        CreateAccount: "Create Account",
        CreateAccountWithGoogle: "Create account with google",
        AlreadyHaveAccount: "Already have account?",
        accountExists: 'User account already exists',
        accountExists_but_NotVerifyed: 'User account already exists but need to be verified Check your email for new verification code',
        succesful: 'User account created successfully Check your email for verification code',
        unkownError: 'User account already exists or something went wrong!'
    }

    const translations = language === "ar" ? translation_Arabic : translation_English;
    
    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        localStorage.setItem("language", language);  
    }, [language]);
    
    const handleChange = (e) => {
        setValues(prev => ({...prev, [e.target.name]: e.target.value }));
    }

    const handleCreateAccount = (e) => {
        e.preventDefault();
        const Error = ValidateValues(values, language);
        setError(Error);
        if (!Error) {
            createAccount(values)
            .then(response => {
                console.log('Server response:', response); 
                if (response === 'User account already exists'){
                    setMessageType("error"); 
                    setMessageState(translations.accountExists);
                    setTimeout(() => setMessageState(""), 3000);
                }else if (response === 'User account created successfully Check your email for verification code'){
                    setMessageType("success"); 
                    setMessageState(translations.succesful);
                    setTimeout(() => setMessageState(""), 3000);
                }else if(response === 'User account already exists but need to be verified Check your email for new verification code'){
                    setMessageType("alert"); 
                    setMessageState(translations.accountExists_but_NotVerifyed);
                    setTimeout(() => setMessageState(""), 3000);
                }
                else{
                    setMessageType("error"); 
                    setMessageState(translations.unkownError);
                    setTimeout(() => setMessageState(""), 3000);
                }
            })
            .catch(err => {
                setMessageType("error");
                setMessageState(translations.unkownError);
                setTimeout(() => setMessageState(""), 3000);
            });
        } 
    };
    

    return(
        <div className="min-h-screen mb-12">
            {message(messageState, messageType, values.Email)}
            <img src={bg} className="h-screen w-screen fixed top-0 -z-10 bg-cover bg-center "/>
            <div className="flex justify-center items-center h-full mt-24 ">
                <div className="w-sm flex flex-col justify-center items-center bg-white rounded-md shadow-xl">

                    {/* Quark Logo */}
                    <a href="/" className="flex flex-row items-center justify-center mt-5">
                        <h1 className="text-5xl text-gray-900 font-sans first-letter:text-blue-600 first-letter:font-bold first-letter:text-6xl">
                            Quark
                        </h1>
                    </a>

                    {/* Info */}
                    <div className="py-4 px-4">
                        <div  className="flex justify-center items-center text-center text-gray-700 bg-blue-100 border-1 border-blue-300 rounded-md p-4">
                            {translations.Access}
                        </div>
                    </div>

                    {/* semi-hidden horizontal gray line */}
                    <hr className='w-[200px]  text-gray-200'/>
                    
                    {/* Email section */}
                    <div className="flex flex-col justify-center w-full  mt-4 p-4">    
                        <h1 className="text-2xl text-gray-600">{translations.Email}</h1>
                        <input autoComplete='billing email' name='Email' type="email" onChange={handleChange} maxLength={60} className="p-2 border-1 w-full border-gray-300 focus:outline-none rounded-lg" placeholder={translations.Email}/>
                        {error && error.Email && <span className="text-sm text-red-500 py-4">{error.Email}</span>}
                    </div>

                    {/* username section */}
                    <div className="flex flex-col justify-center w-full  p-4">    
                        <h1 className="text-2xl text-gray-600">{translations.userName}</h1>
                        <input autoComplete='additional-name' name='UserName' type="text" onChange={handleChange} maxLength={60} className="p-2 border-1 w-full border-gray-300 focus:outline-none rounded-lg" placeholder={translations.userName}/>
                        {error && error.UserName && <span className="text-sm text-red-500 py-4">{error.UserName}</span>}
                    </div>

                    {/* Password section */}
                    <div className="flex flex-col justify-center w-full  p-4">
                        <div className="flex flex-row justify-between items-baseline">
                            <h1 className="text-2xl text-gray-600 ">{translations.Password}</h1>
                            <a className="text-xs text-blue-600 cursor-pointer hover:text-gray-800">{translations.Forgot}</a>
                        </div>
                        <div className="flex flex-row justify-between border-1 w-full items-center rounded-lg border-gray-300 ">
                                <input name='Password' type={eyes ? "text" : "password"} onChange={handleChange} maxLength={16} className="focus:outline-none w-full  p-2" placeholder={translations.Password}/>
                                {eyes ? (<EyeIcon className=' w-6 h-6 text-gray-600 mr-4 ml-4' onClick={(e) => {setEyes(false)}}/>) : (<EyeClosed className=' w-6 h-6 text-gray-600 mr-4 ml-4' onClick={(e) => {setEyes(true)}}/>)}
                        </div>
                        {error && error.Password && <span className="text-sm text-red-500 py-4">{error.Password}</span>}
                    </div>
                    
                    {/* Confirm password section */}
                    <div className="flex flex-col justify-center  w-full p-4">
                        <h1 className="text-2xl text-gray-600 ">{translations.ConfirmPassword}</h1>
                        <input name='ConfirmPassword' type={eyes ? "text" : "password"} onChange={handleChange} maxLength={16} className="p-2 border-1 w-full border-gray-300 focus:outline-none rounded-lg" placeholder={translations.ConfirmPassword}/>
                        {error && error.ConfirmPassword && <span className=" text-sm text-red-500 py-4 ">{error.ConfirmPassword}</span>}
                    </div>

                    {/* create account buttons and links */}
                    <div className="flex flex-col justify-center items-center p-4 px-8 w-full">
                        <button 
                            onClick={handleCreateAccount} 
                            className={`w-full h-10 text-white font-bold bg-blue-500 shadow-md rounded-lg focus:outline-none hover:bg-blue-400 cursor-pointer`} 
                        >{translations.CreateAccount}</button>
                        <button 
                            className={`flex flex-row justify-center gap-4 items-center w-full h-10 text-gray-700 font-bold shadow-md rounded-lg focus:outline-none hover:bg-gray-100 cursor-pointer mt-4`} 
                        ><img src={google} alt="google logo" className='w-6 h-6' />{translations.CreateAccountWithGoogle}</button>
                        <a href='/login' className="text-md text-blue-600 cursor-pointer hover:text-gray-800 mt-5">{translations.AlreadyHaveAccount}</a>
                    </div>

                </div>
            </div>
        </div>
    );
}

