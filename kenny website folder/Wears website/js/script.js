var icon = document.querySelector(".toggle i");
        var submenu = document.getElementById("nav");

        icon.onclick =function() {
            submenu.classList.toggle("kingsley");
            icon.classList.replace("fa-bars", "fa-close");
        }