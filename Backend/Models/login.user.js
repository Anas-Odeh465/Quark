const db = require('../Database/db');
const bcrypt = require('bcrypt');

async function login(email, password){
    let status = {
        success : true,
        reason  : ''
    }
    try{
        const checkTempUserQuery = 'SELECT * FROM temp_users WHERE email=$1';
        const result_temp_user = await db.query(checkTempUserQuery, [email]);

        if (result_temp_user.rows.length > 0){
            status.success = false;
            status.reason = 'Account need to be verified!';
        }

        const checkUserQuery = 'SELECT * FROM users WHERE email=$1';
        const result_user = await db.query(checkUserQuery, [email]);

        if(result_user.rows.length === 0){
           status.success = false;
           status.reason = 'User account does not exists!';
           return status;
        }
        
        const hashed_password = result_user.rows[0].password;
        const isMatch = await bcrypt.compare(password, hashed_password);

        if(!isMatch){
            status.success = false;
            status.reason = 'Incorrect password!';
            return status;
        }else{
            status.success = true;
            status.reason = 'User authenticated successfully!';
            return status;
        }
    }
    catch(error){
            console.log(error);
            status.success = false;
            status.reason = 'Error while checking user';
        return status;
    }
} module.exports = {login};