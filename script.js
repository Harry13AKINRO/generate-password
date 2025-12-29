var copyBtn=document.getElementById('copy');
var copying=false;

function getPassword(){
    var chars="0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*µ€ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var passwordLength=16;
    var password="";

    for(let i=0; i<passwordLength; i++){
        let randomNumber=Math.floor(Math.random()*chars.length);
        password+=chars.substring(randomNumber,randomNumber+1);
        document.getElementById('password').value=password;

        copyBtn.style.background='#6c757d';
        copyBtn.style.color='#fff';
        copying=true;
    }
}

function copyMdp(){
    if(copying==true){
        var inputPassword=document.getElementById('password');
        inputPassword.select();
        document.execCommand('copy');

        copyBtn.style.background='transparent';
        copyBtn.style.color='#6c757d'
    }
}