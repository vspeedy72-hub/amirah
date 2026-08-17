/* =====================================================
   RASIS — MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   ELEMENTS
===================================================== */

const body =
    document.body;

const themeBtn =
    document.getElementById("themeBtn");

const languageBtn =
    document.getElementById("languageBtn");

const languageText =
    document.getElementById("languageText");

const stars =
    document.querySelectorAll(".star");

const ratingLabel =
    document.getElementById("ratingLabel");

const ratingFollowup =
    document.getElementById("ratingFollowup");

const ratingResult =
    document.getElementById("ratingResult");

const followupText =
    document.getElementById("followupText");

const passwordBtn =
    document.getElementById("passwordBtn");

const wifiPassword =
    document.getElementById("wifiPassword");

const reviewLink =
    document.getElementById("reviewLink");

const submitRatingBtn =
    document.getElementById("submitRatingBtn");

const guestComment =
    document.getElementById("guestComment");

const commentCounter =
    document.getElementById("commentCounter");


/* =====================================================
   SETTINGS
===================================================== */

let currentLanguage =
    localStorage.getItem("rasisLanguage") || "ar";

let currentTheme =
    localStorage.getItem("rasisTheme") || "light";

let selectedRating = 0;


/* =====================================================
   DETAILED RATINGS
===================================================== */

const ratings = {

    cleanliness: 0,

    quiet: 0,

    comfort: 0,

    service: 0,

    location: 0

};


/* =====================================================
   TRANSLATIONS
===================================================== */

const ratingTexts = {

    ar: {

        0: "اختر عدد النجوم",

        1: "سيئة جداً",

        2: "سيئة",

        3: "مقبولة",

        4: "جيدة",

        5: "ممتازة"

    },

    en: {

        0: "Choose your rating",

        1: "Very poor",

        2: "Poor",

        3: "Average",

        4: "Good",

        5: "Excellent"

    }

};


/* =====================================================
   LANGUAGE
===================================================== */

function applyLanguage() {

    const isArabic =
        currentLanguage === "ar";


    document.documentElement.lang =
        isArabic ? "ar" : "en";


    document.documentElement.dir =
        isArabic ? "rtl" : "ltr";


    if (languageText) {

        languageText.textContent =
            isArabic ? "EN" : "AR";

    }


    document
        .querySelectorAll("[data-ar][data-en]")
        .forEach(element => {

            element.textContent =
                isArabic
                    ? element.dataset.ar
                    : element.dataset.en;

        });


    document
        .querySelectorAll("[data-placeholder-ar][data-placeholder-en]")
        .forEach(element => {

            element.placeholder =
                isArabic
                    ? element.dataset.placeholderAr
                    : element.dataset.placeholderEn;

        });


    updateRatingLabel();


    localStorage.setItem(
        "rasisLanguage",
        currentLanguage
    );

}


if (languageBtn) {

    languageBtn.addEventListener(
        "click",
        () => {

            currentLanguage =
                currentLanguage === "ar"
                    ? "en"
                    : "ar";


            applyLanguage();

        }
    );

}


/* =====================================================
   THEME
===================================================== */

function applyTheme() {

    if (!themeBtn) return;


    if (currentTheme === "dark") {

        body.classList.add("dark");

        themeBtn.textContent =
            "☀️";

    }

    else {

        body.classList.remove("dark");

        themeBtn.textContent =
            "🌙";

    }


    localStorage.setItem(
        "rasisTheme",
        currentTheme
    );

}


if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        () => {

            currentTheme =
                currentTheme === "light"
                    ? "dark"
                    : "light";


            applyTheme();

        }
    );

}


/* =====================================================
   MAIN RATING
===================================================== */

stars.forEach(star => {

    star.addEventListener(
        "click",
        () => {

            selectedRating =
                Number(
                    star.dataset.rating
                );


            updateStars();

            updateRatingLabel();

            showRatingFollowup();

        }
    );

});


function updateStars() {

    stars.forEach(star => {

        const value =
            Number(
                star.dataset.rating
            );


        star.classList.toggle(
            "active",
            value <= selectedRating
        );

    });

}


function updateRatingLabel() {

    if (!ratingLabel) return;


    const text =
        ratingTexts[currentLanguage][selectedRating];


    ratingLabel.textContent =
        text;

}


/* =====================================================
   FOLLOWUP
===================================================== */

function showRatingFollowup() {

    if (!ratingFollowup) return;


    ratingFollowup.classList.remove(
        "hidden"
    );


    if (!followupText) return;


    if (currentLanguage === "ar") {

        followupText.textContent =
            selectedRating <= 2

                ? "نأسف إن التجربة ما كانت بالمستوى المطلوب. أكمل لنا تقييم التفاصيل حتى نعرف وش يحتاج تحسين."

                : "جميل! 🤍 أكمل لنا تقييم التفاصيل حتى نعرف أكثر عن تجربتك.";

    }

    else {

        followupText.textContent =
            selectedRating <= 2

                ? "We're sorry the experience wasn't what you expected. Please rate the details so we can improve."

                : "That's great! 🤍 Please rate the details of your stay.";

    }

}


/* =====================================================
   DETAILED RATINGS
===================================================== */

const ratingGroups =
    document.querySelectorAll(".stars[data-rating]");


ratingGroups.forEach(group => {

    const ratingName =
        group.dataset.rating;


    const questionStars =
        group.querySelectorAll("button");


    questionStars.forEach(star => {

        star.addEventListener(
            "mouseenter",
            () => {

                const value =
                    Number(
                        star.dataset.value
                    );


                questionStars.forEach(item => {

                    const itemValue =
                        Number(
                            item.dataset.value
                        );


                    item.classList.toggle(
                        "hover",
                        itemValue <= value
                    );

                });

            }
        );


        star.addEventListener(
            "mouseleave",
            () => {

                questionStars.forEach(item => {

                    item.classList.remove(
                        "hover"
                    );

                });

            }
        );


        star.addEventListener(
            "click",
            () => {

                const value =
                    Number(
                        star.dataset.value
                    );


                ratings[ratingName] =
                    value;


                questionStars.forEach(item => {

                    const itemValue =
                        Number(
                            item.dataset.value
                        );


                    item.classList.toggle(
                        "active",
                        itemValue <= value
                    );

                });

            }
        );

    });

});


/* =====================================================
   CHECK DETAILS
===================================================== */

function areAllDetailedRatingsComplete() {

    return (

        ratings.cleanliness > 0 &&

        ratings.quiet > 0 &&

        ratings.comfort > 0 &&

        ratings.service > 0 &&

        ratings.location > 0

    );

}


/* =====================================================
   COMMENT COUNTER
===================================================== */

if (guestComment && commentCounter) {

    guestComment.addEventListener(
        "input",
        () => {

            commentCounter.textContent =
                `${guestComment.value.length} / 500`;

        }
    );

}


/* =====================================================
   VALIDATE PHONE
===================================================== */

function validateGuestPhone(phone) {

    if (!phone) return true;


    const cleanPhone =
        phone.replace(/\s+/g, "");


    return /^05\d{8}$/.test(
        cleanPhone
    );

}


/* =====================================================
   SAVE RATING
===================================================== */

async function saveRating() {

    const guestNameInput =
        document.getElementById(
            "guestName"
        );

    const guestPhoneInput =
        document.getElementById(
            "guestPhone"
        );


    const guestName =
        guestNameInput
            ? guestNameInput.value.trim()
            : "";


    const guestPhone =
        guestPhoneInput
            ? guestPhoneInput.value.trim()
            : "";


    const comment =
        guestComment
            ? guestComment.value.trim()
            : "";


    /* -----------------------------------------------
       VALIDATION
    ----------------------------------------------- */

    if (selectedRating === 0) {

        alert(
            currentLanguage === "ar"
                ? "فضلاً اختر التقييم العام أولاً ⭐"
                : "Please choose your overall rating first ⭐"
        );

        return false;

    }


    if (!areAllDetailedRatingsComplete()) {

        alert(
            currentLanguage === "ar"
                ? "فضلاً قيّم جميع جوانب الإقامة ⭐"
                : "Please rate all aspects of your stay ⭐"
        );

        return false;

    }


    if (
        guestPhone &&
        !validateGuestPhone(guestPhone)
    ) {

        alert(
            currentLanguage === "ar"
                ? "فضلاً اكتب رقم جوال سعودي صحيح مثل 05xxxxxxxx"
                : "Please enter a valid Saudi phone number like 05xxxxxxxx"
        );

        return false;

    }


    /* -----------------------------------------------
       OBJECT
    ----------------------------------------------- */

    const completeRating = {

        id:
            Date.now(),

        guestName,

        guestPhone,

        overall:
            selectedRating,

        comment,

        cleanliness:
            ratings.cleanliness,

        quiet:
            ratings.quiet,

        comfort:
            ratings.comfort,

        service:
            ratings.service,

        location:
            ratings.location,

        date:
            new Date().toISOString()

    };


    /* -----------------------------------------------
       DISABLE BUTTON
    ----------------------------------------------- */

    if (submitRatingBtn) {

        submitRatingBtn.disabled =
            true;

        submitRatingBtn.innerHTML =
            currentLanguage === "ar"
                ? "⏳ جاري إرسال التقييم..."
                : "⏳ Sending review...";

    }


    /* -----------------------------------------------
       LOCAL BACKUP
    ----------------------------------------------- */

    try {

        const oldRatings =
            JSON.parse(
                localStorage.getItem(
                    "rasisRatings"
                ) || "[]"
            );


        oldRatings.push(
            completeRating
        );


        localStorage.setItem(
            "rasisRatings",
            JSON.stringify(oldRatings)
        );

    }

    catch (error) {

        console.error(
            "Local save error:",
            error
        );

    }


    /* -----------------------------------------------
       SUPABASE
    ----------------------------------------------- */

    try {

        if (!window.rasisSupabase) {

            throw new Error(
                "Supabase client is not available."
            );

        }


        const { data, error } =
            await window.rasisSupabase
                .from("ratings")
                .insert({

                    guest_name:
                        completeRating.guestName,

                    guest_phone:
                        completeRating.guestPhone,

                    overall:
                        completeRating.overall,

                    cleanliness:
                        completeRating.cleanliness,

                    quiet:
                        completeRating.quiet,

                    comfort:
                        completeRating.comfort,

                    service:
                        completeRating.service,

                    location:
                        completeRating.location,

                    comment:
                        completeRating.comment

                })
                .select();


        if (error) {

            console.error(
                "SUPABASE RATING ERROR:",
                error
            );

            alert(
                currentLanguage === "ar"
                    ? "حدث خطأ أثناء إرسال التقييم. حاول مرة أخرى."
                    : "There was an error sending your review. Please try again."
            );

            if (submitRatingBtn) {

                submitRatingBtn.disabled =
                    false;

                submitRatingBtn.innerHTML =
                    "⭐ إرسال التقييم";

            }

            return false;

        }


        console.log(
            "SUPABASE RATING SAVED:",
            data
        );


    }

    catch (error) {

        console.error(
            "SUPABASE CONNECTION ERROR:",
            error
        );


        alert(
            currentLanguage === "ar"
                ? "تعذر الاتصال بالخادم. حاول مرة أخرى."
                : "Unable to connect to the server. Please try again."
        );


        if (submitRatingBtn) {

            submitRatingBtn.disabled =
                false;

            submitRatingBtn.innerHTML =
                "⭐ إرسال التقييم";

        }


        return false;

    }


    /* -----------------------------------------------
       SUCCESS
    ----------------------------------------------- */

    if (ratingFollowup) {

        ratingFollowup.classList.add(
            "hidden"
        );

    }


    if (ratingResult) {

        ratingResult.classList.remove(
            "hidden"
        );

    }


    if (submitRatingBtn) {

        submitRatingBtn.style.display =
            "none";

    }


    return true;

}


/* =====================================================
   SUBMIT BUTTON
===================================================== */

if (submitRatingBtn) {

    submitRatingBtn.addEventListener(
        "click",
        async () => {

            await saveRating();

        }
    );

}


/* =====================================================
   PASSWORD
===================================================== */

let passwordVisible = false;


if (passwordBtn && wifiPassword) {

    passwordBtn.addEventListener(
        "click",
        () => {

            passwordVisible =
                !passwordVisible;


            if (passwordVisible) {

                wifiPassword.textContent =
                    "55556666";

                wifiPassword.classList.remove(
                    "password-hidden"
                );

                passwordBtn.textContent =
                    "🙈";

            }

            else {

                wifiPassword.textContent =
                    "••••••••";

                wifiPassword.classList.add(
                    "password-hidden"
                );

                passwordBtn.textContent =
                    "👁";

            }

        }
    );

}


/* =====================================================
   COPY BUTTONS
===================================================== */

document
    .querySelectorAll(".copy-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            async () => {

                const value =
                    button.dataset.copy;


                try {

                    await navigator.clipboard.writeText(
                        value
                    );


                    const original =
                        button.textContent;


                    button.textContent =
                        "✓";


                    setTimeout(
                        () => {

                            button.textContent =
                                original;

                        },
                        1200
                    );

                }

                catch (error) {

                    console.error(
                        "Copy failed:",
                        error
                    );

                }

            }
        );

    });


/* =====================================================
   RETURN HOME
===================================================== */

if (reviewLink) {

    reviewLink.removeAttribute(
        "target"
    );

    reviewLink.setAttribute(
        "href",
        "index.html"
    );

}


/* =====================================================
   INITIALIZE
===================================================== */

applyTheme();

applyLanguage();

updateStars();
