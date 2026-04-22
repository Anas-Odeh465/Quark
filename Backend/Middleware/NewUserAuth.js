const nodemailer = require('nodemailer');
const handlebars = require('handlebars');
const fs = require('fs');
const config = require('../Configuration/config');

const transporter = nodemailer.createTransport({
    host: config.MAIL_HOST,
    port: config.MAIL_PORT,
    secure: config.MAIL_SECURE,
    auth:{
        user: config.AUTH_MAIL,
        pass: config.AUTH_PASS
    }
});

function generateRandomCode() {
    const characters = 'ABCDE5678FGHIJKLMNOPQRS01234TUVWXYZ9';
    let codeArray = [];
    for (let i = 0; i < 4; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        codeArray.push(characters[randomIndex]);
    }
    return codeArray;
}

async function vefiyNewUser(username, email){
   try{
        const randomCodeArray = generateRandomCode();
        const verfiyNewUserAccountTemplate = fs.readFileSync('Emails/quark.mail.template.HTML', 'utf-8');
        const NewUserTemplate = handlebars.compile(verfiyNewUserAccountTemplate);

        const Mail_Data = {
            Name: username,
            CI1: randomCodeArray[0],
            CI2: randomCodeArray[1],
            CI3: randomCodeArray[2],
            CI4: randomCodeArray[3],
        }
        const code = randomCodeArray.join('');

        const HTML_TEMPLATE = NewUserTemplate(Mail_Data);
        const mailOptions = {
            from: config.AUTH_MAIL,
            to: email,
            subject: 'Verify Your QSM Account',
            html: HTML_TEMPLATE
        };

        await transporter.sendMail(mailOptions);

        return code;
    } 
    catch(err) {
        return 'Error sending email: ', err;
    }    
} module.exports = {vefiyNewUser};
