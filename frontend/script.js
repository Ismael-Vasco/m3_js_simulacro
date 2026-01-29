import { fetchGet } from './services/fetch.js'

document.addEventListener('DOMContentLoaded', () => {
    const localsesion = sessionStorage.getItem('rol') || null;
    if (localsesion !== null) {
        if (localsesion === 'Admin') {
            window.location = 'windows/admin/index.html'
        } else {
            window.location = 'windows/user/index.html'
        }

    }
})

document.querySelector('.btn-success')
    .addEventListener('click', () => {
        const email = document.getElementById('email');
        const password = document.getElementById('password');

        fetchGet('users')
            .then(result => {
                result.forEach(user => {
                    if (email.value === user.email && password.value === user.password) {
                        if (user.rol === 'Admin') {
                            sessionStorage.setItem('rol', user.rol)
                            window.location = 'windows/admin/index.html'
                        } else {
                            sessionStorage.setItem('rol', user.rol)
                            window.location = 'windows/user/index.html'
                        }
                    }else{
                        Swal.fire({
                            icon: "error",
                            title: "USUARIO NO REGISTRADO O DATOS INCORRECTOS",
                            showConfirmButton: false,
                            timer: 2500
                        });
                    }

                });
            })
            .catch(e => console.log(e));


    })