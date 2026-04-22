const {checkUser, createTempUser, updateTempUser, verifyNewUserAccount, createUser} = require('../Models/create.user');
const config = require('../Configuration/config');
const { vefiyNewUser } = require('../Middleware/NewUserAuth');
const bcrypt = require('bcrypt');

exports.checkUserAccountInfo = async (req, res) => {
    try {
        const { UserName, Email, Password } = req.body;

        console.log(req.body)
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)){ return res.status(400).json("Invalid email format" )}
        if (Password.length < 8) {return res.status(400).json("Password must be at least 8 characters")}
        if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/.test(Password)){return res.status(400).json("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character")}
        if (UserName.length > 50){return res.status(400).json("Name is too long, it must be at least 10 characters maximum 50!")}
        
        const hashedPassword = await bcrypt.hash(Password, config.SALT_ROUNDS);

        const userData = { 
            username: UserName, 
            email: Email, 
            password: hashedPassword 
        }

        const result = await checkUser(userData);

        if (result.success && result.reason === 'User account does not exists!'){
            const code = await vefiyNewUser(userData.username, userData.email);
            const result = await createTempUser(userData, code);

            if(result === 'User account created successfully!'){
                res.status(200).json('User account created successfully Check your email for verification code');
            }
            else{
                res.status(400).json('Error while creating account please try again');
            }

        }
        else if(result.success && result.reason === 'User account already exists but need to be verified!'){
            const code = await vefiyNewUser(userData.username, userData.email);
            const result = await updateTempUser(userData, code);

            if(result === 'User account updated successfully!'){
                res.status(200).json('User account already exists but need to be verified Check your email for new verification code');
            }
            else{
                res.status(400).json('Error while verifying account please try again');
            }
        }
        else if(!result.success && result.reason === 'User account already exists!'){
            res.status(400).json('User account already exists!');
        }
        else{
            res.status(400).json('Error while creating account please try again!');
        }
        
    } catch (err) {
        res.status(400).json("Error while creating account");
    }
}

exports.verifyCreateUser = async (req, res) => {
    try{
        const {Code, Email} = req.body;
        const result = await verifyNewUserAccount(Email, Code);

        if(result === 'User account verified successfully!'){
            const userCreationResult  = await createUser(Email);
            console.log('Result: ',userCreationResult );
            if(userCreationResult){
                res.status(200).json(userCreationResult );
            }
        }
        else{
            res.status(400).json(result);
        }
    }
    catch (err) {
        res.status(400).json("Error while verifying account!!");
    }
}