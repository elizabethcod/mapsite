const tooltip = document.querySelector('.tooltip');
const objects = document.querySelectorAll('.object');
const popupBg = document.querySelector('.info__bg');
const popup = document.querySelector('.info');

objects.forEach(object => {
    object.addEventListener('click', function () {
        popup.querySelector('.info__photo').setAttribute('src', this.dataset.photo);
        popup.querySelector('.info_title').innerText = this.dataset.title; 
        popup.querySelector('.info__text').innerText = this.dataset.text; 
        popupBg.classList.add('active');
    });

    object.addEventListener('mousemove', function (e) {
        tooltip.innerText = this.dataset.title;
        tooltip.style.top = (e.y + 20) + 'px';
        tooltip.style.left = (e.x + 20) + 'px';
    });

    object.addEventListener('mouseenter', function () { 
        tooltip.style.display = 'block';
    });

    object.addEventListener('mouseleave', function () { 
        tooltip.style.display = 'none';
    });
});
document. addEventListener ('click', (e) => {
    if(e. target === popupBg) {
        popupBg.classList.remove('active');
    }
});