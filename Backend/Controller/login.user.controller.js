const {updateTempUser} = require('../Models/create.user');
const config = require('../Configuration/config');
const { vefiyNewUser } = require('../Middleware/NewUserAuth');
const { login } = require('../Models/login.user');
const jws = require('jsonwebtoken');


exports.login = async (req, res) => {
    try {
        const { Email, Password } = req.body;
        console.log(req.body);
        if(Email === '') { return res.status(400).json("Please fill your email")}
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)){ return res.status(400).json("Invalid email format" )}
        if(Password === '') {return res.status(400).json("Please fill your password")}

        const result = await login(Email, Password);

        if(result.success && result.reason === "User authenticated successfully!") {
            const token = jws.sign({ username: result.username, email: result.email }, config.JWT_SECRET, { expiresIn: '1h' });
            res.cookie('User_Auth_Token', token);
            return res.status(200).json('Login successful');
        } 
        else if (!result.success && result.reason === 'Account need to be verified!') {
            const code = await vefiyNewUser('there', Email); 
            const updateResult = await updateTempUser(Email, code); 

            if (updateResult === 'User account updated successfully!') {
                return res.status(200).json('User account already exists but needs verification. Check your email for a new verification code');
            } 
            else {
                return res.status(400).json('Error while verifying account, please try again');
            }
        } 
        else {
            return res.status(400).json('Invalid credentials or account status');
        }
    } 
    catch (err){
        console.error(err);
        return res.status(500).json('Server Error');
    }
}