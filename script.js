const links = document.querySelectorAll('.navs a');

links.forEach(link => {
    link.addEventListener('click', function () {
        links.forEach(nav => nav.classList.remove('active'));

        this.classList.add('active');
    })
})
function show(catagory) {
    var contents = document.querySelectorAll('.catagory-content');
    contents.forEach(function (content) {
        content.computedStyleMap.display = 'none';
    });

    var active = document.getElementById(catagory);
    if (active) {
        active.style.display = 'block';
    }
};
function show(catagory) {
    var contents = document.getElementsByClassName("all");
    for (var i = 0; i < contents.length; i++) {
        contents[i].style.display = "none";
    }

    var select = document.getElementById(catagory);
    if (select) {
        select.style.display = "block";
    }
}