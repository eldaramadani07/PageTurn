
document.addEventListener("DOMContentLoaded",
function(ngjarja) {

    const BtnSubmit = document.getElementById('register');



    const validate = (ngjarja) => {

        ngjarja.preventDefault();

        const emri = document.getElementById('firstName');
        const mbiemri = document.getElementById('lastName');
        const email = document.getElementById('email');
        const fjalkalimi = document.getElementById('password');
        const konfirmimi = document.getElementById('confirmPassword');
        const telefoni = document.getElementById('telNumber');
        const data = document.getElementById('birthDate');
        const mashkull = document.getElementById('male');
        const femer = document.getElementById('female');

        if (emri.value.trim() === "") {
            alert("Ju lutem shkruani emrin!");
            emri.focus();
            return false;
        }

        if (mbiemri.value.trim() === "") {
            alert("Ju lutem shkruani mbiemrin!");
            mbiemri.focus();
            return false;
        }

        if (email.value.trim() === "") {
            alert("Ju lutem shkruani email-in!");
            email.focus();
            return false;
        }

        if (!emailValid(email.value)) {
            alert("Ju lutem shkruani nje email valid!");
            email.focus();
            return false;
        }

        if (fjalkalimi.value === "") {
            alert("Ju lutem shkruani fjalekalimin!");
            fjalkalimi.focus();
            return false;
        }

        if (fjalkalimi.value.length < 6) {
            alert("Fjalekalimi duhet te kete se paku 6 karaktere!");
            fjalkalimi.focus();
            return false;
        }

        if (konfirmimi.value === "") {
            alert("Ju lutem perseritni fjalekalimin!");
            konfirmimi.focus();
            return false;
        }

        if (fjalkalimi.value !== konfirmimi.value) {
            alert("Fjalekalimet nuk perputhen!");
            konfirmimi.focus();
            return false;
        }

        if (telefoni.value.trim() === "") {
            alert("Ju lutem shkruani numrin e telefonit!");
            telefoni.focus();
            return false;
        }

        if (mashkull.checked === false && femer.checked === false) {
            alert("Ju lutem zgjedhni gjinine!");
            mashkull.focus();
            return false;
        }

        if (data.value === "") {
            alert("Ju lutem zgjedhni daten e lindjes!");
            data.focus();
            return false;
        }

        alert("Regjistrimi u krye me sukses!");
        return true;
    }


    const emailValid = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.toLowerCase());
    }

    BtnSubmit.addEventListener('click', validate);

});
