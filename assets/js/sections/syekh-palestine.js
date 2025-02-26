var renderCardSyekhPalestine = (image, Name, title) => {
    var card =
    `
     <div class="swiper-slide">
        <div class="th-team team-card">
            <div class="img-wrap">
            <div class="team-img">
                <img src="${image}" alt="Team" />
            </div>
            </div>
            <div class="team-card-content">
            <h3 class="box-title" style="height: 68px">
                <a href="team-details.html">${Name}</a>
            </h3>
            <span class="team-desig">${title}</span>
            </div>
        </div>
    </div>
    `;
    return card;
}

$(document).ready(function () {
    fetch('assets/data/syekh-palestine.json')
    .then(response => response.json())  
    .then(data => {
        $('#syekh_div').empty();
        $.each(data, function (index, value) { 
            $('#syekh_div').append(renderCardSyekhPalestine(value.image, value.name, value.title));
        });
    })
    .catch(error => console.error('Error fetching JSON:', error));
});