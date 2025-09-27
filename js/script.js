$(function(){
    $(".kv")
        .on("init", function () {
            $('.slick-slide[data-slick-index="0"]').addClass("add-animation");
        })
.slick({
    dots: false,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    pauseOnHover: false,
    speed: 2000,
    arrows: false,
    autoplaySpeed: 4000, // 自動再生速度4000ミリ秒
    pauseOnFocus: false, // フォーカスで一時停止OFF
});
})

$(function () {
    $('.js-accordion-title').on('click', function() {
        $(this).next().slideToggle(200);
        $(this).toggleClass("open",200);
    });
});


$(function () {
    $(".kv")
      // 最初のスライドに"add-animation"のclassを付ける(data-slick-index="0"が最初のスライドを指す)
    //   .on("init", function () {
    //     $('.slick-slide[data-slick-index="0"]').addClass("add-animation");
    //   })
      // 通常のオプション
      .on({
        // スライドが移動する前に発生するイベント
        beforeChange: function (event, slick, currentSlide, nextSlide) {
          // 表示されているスライドに"add-animation"のclassをつける
          $(".slick-slide", this).eq(nextSlide).addClass("add-animation");
          // あとで"add-animation"のclassを消すための"remove-animation"classを付ける
          $(".slick-slide", this).eq(currentSlide).addClass("remove-animation");
        },
        // スライドが移動した後に発生するイベント
        afterChange: function () {
          // 表示していないスライドはアニメーションのclassを外す
          $(".remove-animation", this).removeClass(
            "remove-animation add-animation"
          );
        },
      });
  });


  // ハンバーガーメニュー
$('.header-hamburger').click(function () {
    $('body').toggleClass('active');
});

$('.main-nav a').click(function () {
    $('body').removeClass('active');
});
