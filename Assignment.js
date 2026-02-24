let form = document.forms['userInfo']
let name = form['name'];
let email = form['email'];
let phone = form['phone'];
let gender = form['gender'];
let intro = form['intro'];
let main = document.getElementById('main');
let errorGender = gender[0].parentNode.querySelector('.error')
let errorName = name.nextElementSibling;
let errorEmail = email.nextElementSibling;
let errorPhone = phone.nextElementSibling;
let submitBtn = form.querySelector('button[type="submit"]');
submitBtn.onclick = function(e) {
    e.preventDefault();
    let validName = false;
    let validEmail = false;
    let validPhone = false;
    let validGender = false;
    //validate name
    if (name.value === '' || name.value.length === 0) {
        errorName.innerText = '*Please enter full name (max 50 characters)';
    } else{
        errorName.classList.add('valid');
        errorName.innerText ='v';
        validName = true;
    }
    //validate email
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value)){
        errorEmail.innerText = '*Please enter valid email address';
    } else{
        errorEmail.classList.add('valid');
        errorEmail.innerText = 'v';
        validEmail = true;
    }
    //validate phone number
    if (phone.value === '' || phone.value.length === 0 || isNaN(phone.value)){
        errorPhone.innerText = '*Please enter phone number';
    } else{
        errorPhone.classList.add('valid');
        errorPhone.innerText = 'v';
        validPhone = true;
    }
    //validate gender
    if (!form.querySelector('input[name="gender"]:checked')) {
         errorGender.innerText = '*Please select a gender.';
    } else{
        errorGender.classList.add('valid');
        errorGender.innerText = 'v';
        validGender = true;
    }
    //when valid: show inputted information
    if(validName && validEmail && validPhone && validGender && validGender){
        let hobbies = Array.from(form.querySelectorAll('input[name="hobbies"]:checked')).map(h => h.value);
        main.innerHTML =
            `<h1>User's Information</h1>
            <p><strong>Full Name: </strong>${name.value}</p>
            <p><strong>Email: </strong>${email.value}</p>
            <p><strong>Phone: </strong>${phone.value}</p>
            <p><strong>Gender: </strong>${gender.value}</p>
            <p><strong>Hobbies: </strong>${hobbies.join(', ')}</p>
            <p><strong>About yourself: </strong>${intro.value}</p>
         `
    }
}