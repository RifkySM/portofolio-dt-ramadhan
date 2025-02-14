function renderCardGallery(title, description, image) {
    var card =
        `
        <div class="swiper-slide">
            <div class="project-card">
            <div class="project-img">
                <img
                src="${image}"
                alt="${title}"
                />
            </div>
            <div class="project-content">
                <div
                class="project-card-bg-shape"
                data-mask-src="assets/img/shape/project-card-bg-shape1-1.png"
                ></div>
                <h3 class="project-title">
                <a href="#">${title}</a>
                </h3>
                <p class="project-subtitle">${description}</p>
            </div>
            </div>
        </div>
        `;
    return card;
    
}
$(document).ready(function () {
    fetch('assets/data/galleries.json')
    .then(response => response.json())  
    .then(data => {
        $('#gallery_slider').empty();
        $.each(data, function (index, value) { 
            $('#gallery_slider').append(renderCardGallery(value.title, value.description, value.image));
        });
    })
    .catch(error => console.error('Error fetching JSON:', error));
});