$(function() {
    /* The logic behind a sticky header menu.
       This feature enables a sticky menu to appear when scrolling.
       When the viewport height becomes greater than the "intro" block,
       the sticky menu for the "header" block appears. This also works
       on the mobile version.
    */
    let header = $("#header"),
        introH = $("#intro").innerHeight(),
        scrollOffset = $(window).scrollTop();

    checkScroll(scrollOffset);

    $(window).on("scroll", function() {
        scrollOffset = $(window).scrollTop();

        checkScroll(scrollOffset);
    });

    function checkScroll(scrollOffset) {

        if (scrollOffset >= introH) {
            header.addClass("header--fixed");
        } else {
            header.removeClass("header--fixed");
        }
    }
    /*End of logic*/

    /*Smooth scrolling logic for page elements*/
    $("[data-scroll]").on("click", function(event) {
        event.preventDefault();

        let $this = $(this),
            blockId = $this.data("scroll"),
            blockOffset = $(blockId).offset().top;

        $("nav a").removeClass("active");
        $this.addClass("active");

        $("html, body").animate({
            scrollTop: blockOffset
        }, 2500);
    })
    /*End of logic*/

    /*Burger menu animation logic*/
    $("#nav_toggle").on("click", function(event) {
        event.preventDefault();

        $(this).toggleClass("active");
        $("nav").toggleClass("active");
    })
    /*End of logic*/

    /*Collapse*/
    $("[data-collapse]").on("click", function(event) {
        event.preventDefault();

        let $this = $(this),
            blockId = $this.data("collapse"),
            $header = $this.closest(".accordion__header");

        if($header.hasClass("active")) {
            $header.removeClass("active");
            $(blockId).slideUp(500);
        } else {
            $(".accordion__header.active").removeClass("active");
            $(".accordion__content:visible").slideUp(500);
        }

        $this.toggleClass("active");
        $(blockId).slideToggle(500);
    })

    $('[data-slider]').slick({
        infinite: true,
        fade: false,
        slidesToShow: 1,
        autoplay: true,
        autoplaySpeed: 300,
    });
});