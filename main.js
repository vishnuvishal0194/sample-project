$(document).ready(function () {
  $("button").on("click", function () {
    $(".message").text("Hello from jQuery!").toggleClass("active");
  });
});
