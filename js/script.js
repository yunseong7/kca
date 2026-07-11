$(function () {
    $(".btn_search").on("click", function () {
        $(".search_box_wrap").toggleClass("on");
    });
    var main_slide = new Swiper('.main_slide_wrap', {
        loop: true,
        speed: 600,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },
        navigation: {
            nextEl: ".main_slide_wrap .swiper-button-next",
            prevEl: ".main_slide_wrap .swiper-button-prev",
        },
    });

    var main_isPlaying = true;
    $(".play_stop_button").on("click", function () {
        if (main_isPlaying) {
            main_slide.autoplay.stop();
            $(this).addClass("is_play");
        } else {
            main_slide.autoplay.start();
            $(this).removeClass("is_play");
        }
        main_isPlaying = !main_isPlaying;
    });

    new Swiper('.notice_banner_slide', {
        loop: true,
        speed: 600,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },
        navigation: {
            nextEl: ".notice_banner_next",
            prevEl: ".notice_banner_prev",
        },
        pagination: {
            el: ".notice_banner_pager",
            clickable: true,
        },
    });

    var etc_isPlaying = true;
    var etc_banner_slide = new Swiper('.etc_banner_slide_wrap', {
        loop: true,
        speed: 600,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },
        navigation: {
            nextEl: ".etc_banner_slide_wrap .swiper-button-next",
            prevEl: ".etc_banner_slide_wrap .swiper-button-prev",
        },
    });

    $(".etc_banner_slide_wrap .play_stop_button").on("click", function () {
        if (etc_isPlaying) {
            etc_banner_slide.autoplay.stop();
            $(this).addClass("is_play");
        } else {
            etc_banner_slide.autoplay.start();
            $(this).removeClass("is_play");
        }
        etc_isPlaying = !etc_isPlaying;
    });

    $(".notice_tab_item > a").on("click", function (e) {
        e.preventDefault();
        var $item = $(this).parent();
        if ($item.hasClass("active")) return;
        $(".notice_tab_item").removeClass("active");
        $item.addClass("active");
    });

    $("header .top_menu").hover(
        function () {
            $(".header_bg").toggleClass("on");
            $(".top_sub_menu").toggleClass("on");
        }
    );

    $(".close_icon").on("click", function () {
        $(".search_box_wrap").removeClass("on");
    });

    // 탭메뉴로 인해 해결이 어려워 gpt에게 도움 요청함.
    function noticeHeight() {
        var h =
            $(".notice_tab_list").outerHeight() +
            $(".notice_tab_item.active .notice_tab_cont").outerHeight() +
            20;

        $(".notice_area").height(h);
    }

    noticeHeight();

    $(".notice_tab_item > a").on("click", function(e){
        e.preventDefault();

        $(".notice_tab_item").removeClass("active");
        $(this).parent().addClass("active");

        noticeHeight();
    });

    $(window).on("resize", function(){
        noticeHeight();
    });
});
