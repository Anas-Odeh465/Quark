export default function ValidateValues(values, language) {
    let error = {};
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const password_pattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

    const translation_Arabic = {
        longName: 'الاسم طويل للغاية جرب اسما اقصر',
        emptyName: 'املأ اسمك من فضلك',
        emapty_email: 'املأ بريدك الإلكتروني من فضلك',
        Invalid_email : 'تنسيق البريد الإلكتروني غير صالح',
        emptyPassword : 'املأ كلمة المرور من فضلك',
        PasswordRole: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل وتحتوي على حرف كبير واحد على الأقل وحرف صغير واحد ورقم واحد وحرف خاص واحد',
        ConfirmPassword: 'كلمات المرور غير متطابقة',
        emptyConfirmPassword: 'املأ تأكيد كلمة المرور من فضلك'
    }
    
    const translation_English = {
        longName: 'The name is too long',
        emptyName: 'Fill your name please',
        emapty_email: 'Fill your email please',
        Invalid_email : 'Invalid email format',
        emptyPassword : 'Fill your password please',
        PasswordRole: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        ConfirmPassword: 'Passwords do not match',
        emptyConfirmPassword: 'Fill password confirmation please'
    }

    const translations = language === "ar" ? translation_Arabic : translation_English;

    if (!values.UserName) {
        error.UserName = translations.emptyName;
    } else if (values.UserName.length > 50) {
        error.UserName = translations.longName;
    }

    if (!values.Email) {
        error.Email = translations.emapty_email;
    } else if (!email_pattern.test(values.Email)) {
        error.Email = translations.Invalid_email;
    }

    if (!values.Password) {
        error.Password = translations.emptyPassword;
    } else if (!password_pattern.test(values.Password)) {
        error.Password = translations.PasswordRole;
    }

    if (!values.ConfirmPassword) {
        error.ConfirmPassword = translations.emptyConfirmPassword;
    } else if (values.Password !== values.ConfirmPassword) {
        error.ConfirmPassword = translations.ConfirmPassword;
    }

    return Object.keys(error).length === 0 ? null : error;
}

export function ValidateValues_2(values, language) {

    let error = {};
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const password_pattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

    const translation_Arabic = {
        emapty_email: 'املأ بريدك الألكتروني من فضلك',
        PasswordRole: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل وتحتوي على حرف كبير واحد على الأقل وحرف صغير واحد ورقم واحد وحرف خاص واحد',
        Invalid_email : 'تنسيق البريد الإلكتروني غير صالح',
        emptyPassword : 'املأ كلمة المرور من فضلك',
    }
    
    const translation_English = {
        Invalid_email : 'Invalid email format',
        emapty_email: 'Fill your email please',
        emptyPassword : 'Fill your password please',
        PasswordRole: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    }

    const translations = language === "ar" ? translation_Arabic : translation_English;

    if (!values.Email) {
        error.Email = translations.emapty_email;
    } else if (!email_pattern.test(values.Email)) {
        error.Email = translations.Invalid_email;
    }

    if (!values.Password) {
        error.Password = translations.emptyPassword;
    } else if (!password_pattern.test(values.Password)) {
        error.Password = translations.PasswordRole;
    }

    return Object.keys(error).length === 0 ? null : error;
}
