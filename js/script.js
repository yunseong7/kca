$(function () {
    var main_slide = new Swiper('.main_slide_wrap', {
        loop: true,
        speed: 600,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        }
    });

    $("header .top_menu > li > a").hover(function () {
        $(".header_bg").toggleClass("on");
        $(".top_sub_menu").toggleClass("on");
    });
});
