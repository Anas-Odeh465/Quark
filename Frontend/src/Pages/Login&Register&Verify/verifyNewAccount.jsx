import { AlertCircleIcon, CheckCircleIcon, Code } from 'lucide-react';
import { useState, useRef, useEffect} from 'react';
import bg from '../../assets/login and sign up background.png';
import { verifyCreateAccount } from '../../server';
import { useLocation } from 'react-router-dom';


function message(messageState, messageType){
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr"; 
    }, [language]);

    if(messageType === 'success'){
        setTimeout(() => window.location.href = 'http://localhost:5173/login' , 3000);
    }
    return(
        <div>
            {messageState && (
            <div className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-[500px] h-52 shadow-2xl bg-white flex items-center justify-center p-4 `}>
                <div className="flex flex-row gap-5 justify-center items-center text-lg text-gray-800 ">
                    {messageType === 'success' ? (<CheckCircleIcon className='text-green-600 w-13 h-13'/>) :
                     messageType === 'error' ? (<AlertCircleIcon className='text-red-600 w-13 h-13'/>): ''}  
                    {messageState}
                </div>
            </div>
            )}
        </div>
    );
}

export default function VerifyNewUser(){
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
    const [messageState, setMessageState] = useState(""); 
    const [messageType, setMessageType] = useState("");
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const email = searchParams.get('email');
    const [isDisabled, setIsDisabled] = useState(false);
    const [values, setValues] = useState({
        in_1: '',
        in_2: '',
        in_3: '',
        in_4: '',
    });

    const translation_Arabic = {
        send:'سيتم إرسال رمز التحقق إلى بريدك الإلكتروني، يرجى إدخال الرمز',
        Verify:'تحقق',
        verified:'تم التحقق من الحساب بنجاح',
        invalidCode:'رمز التحقق غير صالح!',
        expired:'لقد انتهت صلاحية رمز التحقق!',
    }
    
    const translation_English = {
        send:'We send to your email the verification code please enter the code',
        Verify:'Verify',
        verified:'Account verified successfully',
        invalidCode:'Invalid verification code!',
        expired:'Verification code has expired!',
    }

    const translations = language === "ar" ? translation_Arabic : translation_English;
    
    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr"; 
    }, [language]);

    const inputREF = [useRef(null), useRef(null), useRef(null), useRef(null)]

    const handleLetters = (e) => {
        const value = e.target.value.toUpperCase();
        setValues(prev => ({ ...prev, [e.target.name]: value }));
    };

    const handleBackspace = (e) => {
        const value = e.target.value.toUpperCase();
        const currentIndex = parseInt(e.target.name.split('_')[1]) - 1;

        if (e.key === 'Backspace') {
            if (value === '' && currentIndex > 0) {
              inputREF[currentIndex - 1]?.current?.focus();
            }
        }
        else if (value){
            inputREF[currentIndex + 1]?.current?.focus();
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsDisabled(true);
        const finalCode = Object.values(values).join('').toUpperCase();
        if (finalCode.length < 4) {
            setMessageType('error');
            setMessageState('Please enter all of the verification code.');
            setTimeout(() => setMessageState(""), 3000);
        }
        else{
            const data = {
                Code: finalCode,
                Email: email
            }
            verifyCreateAccount(data)
            .then(response => {
                console.log('Server response:', response); 
                if(response === 'User account created successfully.'){
                    setMessageType('success');
                    setMessageState(translations.verified);
                    setTimeout(() => setMessageState(""), 3000);
                }else if (response === 'Verification code has expired!'){
                    setMessageType('error');
                    setMessageState(translations.expired);
                    setTimeout(() => setMessageState(""), 3000);
                }
                else{
                    setMessageType('error');
                    setMessageState(translations.invalidCode);
                    setTimeout(() => setMessageState(""), 3000);
                }
            })
        }
    };

    return (
        <div className="min-h-screen ">
            {message(messageState, messageType)}
            <img src={bg} className="h-screen w-screen fixed top-0 -z-10 bg-cover bg-center "/>
            <div className="flex justify-center items-center h-full mt-20">
                <div className="w-full rounded-lg p-8">
                    <div className="flex flex-row justify-center items-center space-x-2 h-16">
                        <a href="/" className="flex flex-row items-center justify-center mt-5">
                            <h1 className="text-5xl text-gray-900 font-sans first-letter:text-blue-600 first-letter:font-bold first-letter:text-6xl">
                                Quark
                            </h1>
                        </a>
                    </div>
                    <div className="flex flex-col justify-center text-center items-center p-8">
                        <div className="space-y-6">
                            <div className=" text-gray-700 text-sm">
                                {translations.send}
                            </div>
                            <div className="flex flex-row space-x-8 gap-2 p-12 rounded-2xl bg-gray-100">
                                <input 
                                    type="text" 
                                    maxLength={1} 
                                    value={values.in_1} 
                                    name='in_1' 
                                    onChange={handleLetters} 
                                    onKeyDown={handleBackspace}
                                    ref={inputREF[0]}
                                    className="p-2 border-b-2 text-center text-gray-700 text-4xl border-blue-500 focus:outline-none bg-gray-200 w-15 h-15"
                                 />
                                <input 
                                    type="text" 
                                    maxLength={1} 
                                    value={values.in_2} 
                                    name='in_2' 
                                    onChange={handleLetters} 
                                    onKeyDown={handleBackspace}
                                    ref={inputREF[1]}
                                    className="p-2 border-b-2 text-center text-gray-700 text-4xl border-blue-500 focus:outline-none bg-gray-200 w-15 h-15" 
                                />
                                <input 
                                    type="text" 
                                    maxLength={1} 
                                    value={values.in_3} 
                                    name='in_3' 
                                    onChange={handleLetters} 
                                    onKeyDown={handleBackspace}
                                    ref={inputREF[2]}
                                    className="p-2 border-b-2 text-center text-gray-700 text-4xl border-blue-500 focus:outline-none bg-gray-200 w-15 h-15" 
                                />
                                <input
                                    type="text" 
                                    maxLength={1} 
                                    value={values.in_4}
                                    name='in_4' 
                                    onChange={handleLetters} 
                                    onKeyDown={handleBackspace}
                                    ref={inputREF[3]}
                                    className="p-2 border-b-2 text-center text-gray-700 text-4xl border-blue-500 focus:outline-none bg-gray-200 w-15 h-15"
                                />
                            </div>
                            <button disabled={isDisabled} onClick={handleSubmit} className={isDisabled ? "lg:w-50 w-full h-12 bg-gray-600 text-white rounded-lg cursor-pointer" : "lg:w-50 w-full h-12 bg-blue-500 hover:bg-blue-400 text-white rounded-lg cursor-pointer"}>
                                {translations.Verify}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}