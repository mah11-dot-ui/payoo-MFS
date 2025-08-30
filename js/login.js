// console.log('button file clicked added')
// document.getElementById('login-btn').addEventListener('click', function(event){
//     event.preventDefault(); // Vejal for begenners
//     console.log('Button Clicked')
//     const phoneNumber = document.getElementById('phone-number');
//     console.log(phoneNumber);
//     const pinNumber = document.getElementById('pin-number');
//     console.log(phoneNumber, pinNumber);


//     if(phoneNumber==='01716157704, 0171667589' && pinNumber==='1234, 5678'){
//         console.log('you are logged in');
        
// }
// else{
//     alert('wrong phone number or pin number');
// }


// );
document.getElementById('login-btn').addEventListener('click', function(event){
    window.location.href = '/home.html'
    event.preventDefault();
    console.log('Button Clicked');

    const phoneNumber = document.getElementById('phone-number');
    const pinNumber = document.getElementById('pin-number');
    console.log(phoneNumber, pinNumber);
    
    if(phoneNumber=== '01716157704' && pinNumber==='1234'){
        console.log('you are logged in');
}

else{
    alert('wrong phone number or pin number');
}
});