(function($) {
  "use strict"

  // Mobile Nav button toggle
  $('.navbar-toggle-btn').on('click', function() {
    $('.navbar-menu').toggleClass('navbar-menu-active');
  });

  // Mobile Search button toggle
  $('.search-toggle-btn').on('click', function() {
    $('.navbar-search').toggleClass('navbar-search-active');
  });

  // Mobile dropdown
  $('.navbar-menu .has-dropdown > a').on('click', function(e) {
    e.preventDefault();
    $(this).parent().toggleClass('dropdown-active');
  });

  // Home Owl
  $('#home-owl').owlCarousel({
    rtl:true,
    items:1,
    loop: true,
    autoplay: true,
    margin: 0,
    nav: true,
    dots: true,
    navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>']
  });

  // Testimonial Owl
  $('#partners-owl').owlCarousel({
    rtl:true,
    items: 9,
    loop: true,
    autoplay: true,
    margin: 1,
    nav: false,
    dots: true,
     navigation: false,
   
 responsiveClass:true,
    responsive:{
        0:{
            items:1,
            nav:false
        },
        600:{
            items:3,
            nav:false
        },
        1000:{
            items:7,
            nav:false,
            loop:false
        }
    }


  });

	// Parallax Background
	$.stellar({
		responsive: true
	});


})(jQuery);
