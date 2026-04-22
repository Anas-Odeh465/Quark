const db = require('../Database/db');

async function checkUser(userData){
    try{
        const checkTempUserQuery = 'SELECT * FROM temp_users WHERE email=$1';
        let status = {
            success : true,
            reason  : ''
        };
    
        const result = await db.query(checkTempUserQuery, [userData.email]);
        if(result.rows.length > 0) {
            status.success = true;
            status.reason = 'User account already exists but need to be verified!';
            return status;
        }
        else{
            const checkUserQuery = 'SELECT * FROM users WHERE email=$1';
            const result = await db.query(checkUserQuery, [userData.email]);
            if(result.rows.length > 0){
                status.success = false;
                status.reason = 'User account already exists!';
                return status;
            }
            else{
                status.success = true;
                status.reason = 'User account does not exists!';
                return status;
            }
        }
    }
    catch(error){
        console.log(error);
        return error;
    }
} 

async function createTempUser(userData, code){
    try{
        const {username, email, password} = userData;
        const addTempUserQuery = `INSERT INTO temp_users (username, email, password, verification_code, is_verified ) VALUES ($1, $2, $3, $4, $5)`;
        await db.query(addTempUserQuery, [username, email, password, code, 0]);
        return 'User account created successfully!';
    }
    catch(error){
        console.log(error);
        return error;
    }
} 

async function updateTempUser(userData, code){
    try{
        const {email} = userData;
        const addTempUserQuery = `UPDATE temp_users SET verification_code=$1, expire_at=CURRENT_TIMESTAMP + INTERVAL '15 minutes' WHERE email=$2`;
        await db.query(addTempUserQuery, [code, email]);
        return 'User account updated successfully!';
    }
    catch(error){
        console.log(error);
        return error;
    }
} 

async function verifyNewUserAccount(email, code){
    try{
        const verifyUserQuery = `SELECT * FROM temp_users WHERE email=$1`;
        const result =  await db.query(verifyUserQuery, [email]);
        if (result.rows.length === 0) {
            return 'Undefind user!';
        }else{
            const user = result.rows[0];
            const currentTime = new Date(); 
            if (user.expire_at < currentTime) {
                return 'Verification code has expired!';
            }
            else if(code !== user.verification_code){
                return 'Invalid verification code!';
            }
            else{
                const updateUserQuery = `update temp_users set is_verified =$1 where email = $2`;
                await db.query(updateUserQuery, [1, email]);
                return 'User account verified successfully!';
            }
        }

    }
    catch(error){
        console.log(error);
        return error;
    }
}

async function createUser(email) {
    try {
        console.log('createUser: ', email);

        const checkVerified = `SELECT username, email, password, is_verified FROM temp_users WHERE email = $1`;
        const result = await db.query(checkVerified, [email]);

        if (result.rows.length === 0) {
            return 'User account not found.';
        }

        const user = result.rows[0];

        if (user.is_verified === 0) {
            return 'User account not verified.';
        }

        if (!user.username || !user.email || !user.password) {
            return 'Missing user data in temp_users.';
        }

        const createUserQuery = `INSERT INTO users (username, email, password) VALUES ($1, $2, $3)`;
        await db.query(createUserQuery, [user.username, user.email, user.password]);

        const deleteTempUser = `DELETE FROM temp_users WHERE email = $1`;
        await db.query(deleteTempUser, [email]);

        return 'User account created successfully.';
    } catch (error) {
        console.error('Error creating user:', error);
        return 'Error creating user. Please try again later.';
    }
} module.exports =  {createUser, checkUser, createTempUser, updateTempUser, verifyNewUserAccount};

