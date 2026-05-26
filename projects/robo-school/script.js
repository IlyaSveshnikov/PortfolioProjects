document.getElementById("next").addEventListener("click", () => {
    document.getElementById("first_trainer").scrollIntoView({block: "nearest"});
});

document.getElementById("prev").addEventListener("click", () => {
    document.getElementById("last_trainer").scrollIntoView({block: "nearest"});
});

const menu = document.getElementById("mobile_menu");
const list = document.getElementById("mobile_list");

const open = () => {
    menu.style.width = "100vw";
    list.style.width = "100vw";
    document.body.style.overflow = "hidden";
}

const close = () => {
    menu.style.width = "0";
    list.style.width = "0";
    document.body.style.overflow = "scroll";
}

document.getElementById("menu_btn").addEventListener("click", () => {
    open();
});

document.getElementById("close").addEventListener("click", () => {
    close();
});

document.getElementById("go_to_about").addEventListener("click", () => {
    close();
    document.location.href = '#about';
});

document.getElementById("go_to_trainers").addEventListener("click", () => {
    close();
    document.location.href = '#trainers';
});

document.getElementById("go_to_price").addEventListener("click", () => {
    close();
    document.location.href = '#price';
});