const $ = globalThis.jQuery;

function closeSubmenus(except) {
    $(".submenu-button").not(except).each(function (ignore, element) {
        const button = $(element);
        if (button.attr("aria-expanded") === "true") {
            button.attr("aria-expanded", "false");
            if (!globalThis.matchMedia("(min-width: 992px)").matches) {
                button.next().stop(true, true).slideUp(250);
            }
        }
    });
}

function toggleMenu(open) {
    const button = $(".menu-button");
    const current = button.attr("aria-expanded") === "true";
    if (current !== open) {
        button.attr("aria-expanded", String(open));
        if (open) {
            $(".menu").stop(true, true).slideDown(300);
        } else {
            $(".menu").stop(true, true).slideUp(300);
        }
    }
}

function toggleSubmenu(event) {
    const button = $(event.currentTarget);
    const open = button.attr("aria-expanded") !== "true";
    closeSubmenus(button);
    button.attr("aria-expanded", String(open));
    if (!globalThis.matchMedia("(min-width: 992px)").matches) {
        button.next().stop(true, true).slideToggle(250);
    }
}

function resetMenu() {
    $(".menu, .submenu").stop(true, true).removeAttr("style");
    $(".menu-button, .submenu-button").attr("aria-expanded", "false");
}

function closeAll() {
    closeSubmenus(null);
    toggleMenu(false);
}

function createSliders() {
    $(".slider").slick({
        arrows: true,
        dots: true,
        infinite: true,
        nextArrow: "<button class=\"arrow arrow-next\" type=\"button\" " +
        "aria-label=\"Следующий слайд\"></button>",
        prevArrow: "<button class=\"arrow arrow-prev\" type=\"button\" " +
        "aria-label=\"Предыдущий слайд\"></button>",
        responsive: [
            {breakpoint: 992, settings: {slidesToShow: 2}},
            {breakpoint: 768, settings: {slidesToShow: 1}}
        ],
        slidesToScroll: 1,
        slidesToShow: 3
    });
}

function choosePlan(event) {
    const message = $("#message");
    const text = String(message.val());
    const name = $(event.currentTarget).data("plan");
    const plan = "Интересует тариф: " + name;
    if (text === "" || text.startsWith("Интересует тариф: ")) {
        message.val(plan);
    }
}

function sendRequest(event) {
    const form = event.currentTarget;
    const button = $(form).find("button");
    const status = $(".request-status");
    event.preventDefault();
    button.prop("disabled", true).addClass("loading");
    status.removeClass("error").text("Отправляем заявку…");
    globalThis.fetch(form.action, {
        body: new globalThis.FormData(form),
        headers: {Accept: "application/json"},
        method: "POST"
    }).then(function (response) {
        if (!response.ok) {
            throw new Error("Request failed");
        }
        form.reset();
        status.text("Заявка отправлена. Скоро мы с вами свяжемся.");
    }).catch(function () {
        status.addClass("error").text(
            "Не удалось отправить заявку. Попробуйте ещё раз."
        );
    }).finally(function () {
        button.prop("disabled", false).removeClass("loading");
    });
}

function startPage() {
    const video = globalThis.document.querySelector(".hero-video");
    const desktop = globalThis.matchMedia("(min-width: 992px)");
    createSliders();
    $(".menu-button").on("click", function (event) {
        toggleMenu($(event.currentTarget).attr("aria-expanded") !== "true");
    });
    $(".submenu-button").on("click", toggleSubmenu);
    $(".menu a").on("click", closeAll);
    $("[data-plan]").on("click", choosePlan);
    $("#request").on("submit", sendRequest);
    $(globalThis.document).on("click", function (event) {
        if ($(event.target).closest(".bar").length === 0) {
            closeAll();
        }
    });
    $(globalThis.document).on("keydown", function (event) {
        if (event.key === "Escape") {
            closeAll();
        }
    });
    desktop.addEventListener("change", resetMenu);
    if (globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        video.pause();
        $.fx.off = true;
    }
}

$(startPage);
