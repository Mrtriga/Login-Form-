"use strict";


/* =========================
   LOGIN FORM
========================= */

const loginForm =
    document.getElementById("loginForm");


loginForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const username =
            document.getElementById("username").value.trim();


        const password =
            document.getElementById("password").value.trim();


        if (!username || !password) {

            alert(
                "Please enter your username and password."
            );

            return;
        }


        alert(
            "Login submitted for " + username
        );

    }
);


/* =========================
   FORGOT PASSWORD
========================= */

const forgotPassword =
    document.getElementById(
        "forgotPassword"
    );


forgotPassword.addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        alert(
            "Password recovery will be available here."
        );

    }
);


/* =========================
   SIGNUP
========================= */

const signup =
    document.getElementById("signup");


signup.addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        alert(
            "Signup page will be available here."
        );

    }
);