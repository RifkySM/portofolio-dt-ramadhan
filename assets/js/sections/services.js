var renderCardService = (icon, title, description, link) =>{
    var card = 
    `
    <div class="col-xl-3 col-md-6">
        <div class="service-card">
            <div class="box-icon">
            <img
                src="${icon}"
                alt="Icon"
            />
            </div>
            <div class="box-content" >
            <h3 class="box-title mt-30" style="height: 68px">
                <a href="about.html">${title}</a>
            </h3>
            <p class="box-text" style="height: 200px">
                ${description}
            </p>
            <a href="${link}" target="_blank" class="th-btn"
                >Learn More<i class="fas fa-arrow-up-right ms-2"></i
            ></a>
            </div>
        </div>
    </div>
    `
    return card;
}

$(document).ready(function () {
    fetch('assets/data/services.json')
    .then(response => response.json())  
    .then(data => {
        $('#services_div').empty();
        $.each(data, function (index, value) { 
            $('#services_div').append(renderCardService(value.icon, value.title, value.description, value.link));
        });
    })
    .catch(error => console.error('Error fetching JSON:', error));
});