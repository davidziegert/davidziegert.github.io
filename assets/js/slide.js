$(document).ready(function () {
  const box = $(".box-menu");
  const menu_item_1 = $(".menu-item:nth-of-type(1)");
  const menu_item_2 = $(".menu-item:nth-of-type(2)");
  const menu_item_3 = $(".menu-item:nth-of-type(3)");
  const menu_item_4 = $(".menu-item:nth-of-type(4)");

  box.addClass("slide-down-box");
  menu_item_1.addClass("slide-in-menu-item");
  menu_item_2.addClass("slide-in-menu-item-delay-1");
  menu_item_3.addClass("slide-in-menu-item-delay-2");
  menu_item_4.addClass("slide-in-menu-item-delay-3");
});
