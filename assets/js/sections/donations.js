const formatIDR = (number) => 
    new Intl.NumberFormat('id-ID', {maximumFractionDigits: 2, useGrouping: true }).format(number);

function renderCardDonation(img_thumbnail, title, progress_percent, raised_fund, target_fund, url) {
    progress_percent = progress_percent.toFixed(2) || 0;
    raised_fund = formatIDR(raised_fund);
    target_fund = formatIDR(target_fund);
    
    var color;
    var danger_color = "--theme-color: #FF5528;";
    var warning_color = "--theme-color: var(--theme-color2);";

    if (progress_percent >= 70) {
        color = null;
    }else if (progress_percent >= 30) {
        color = warning_color;
    }else {
        color = danger_color;
    }

    var card =
        `
         <div class="swiper-slide">
            <div class="donation-card" style="${color}">
                <div class="box-thumb">
                <img
                    src="${img_thumbnail}"
                    alt="image"
                />
                <div class="donation-card-tag">${progress_percent}%</div>
                </div>
                <div class="box-content">
                <h3 class="box-title" style="height:68px">
                    <a href="${url}" target="_blank" class="two-lines">${title}</a>
                </h3>
                <div class="donation-card_progress-wrap">
                    <div class="progress">
                    <div class="progress-bar" style="width: ${progress_percent}%"></div>
                    </div>
                    <div class="donation-card_progress-content">
                    <span class="donation-card_raise">Terkumpul Rp.${raised_fund}</span>
                    <span class="donation-card_goal">Target Rp.${target_fund}</span>
                    </div>
                </div>
                <a href="${url}" target="_blank" class="th-btn style6">Donasi Sekarang <i class="fas fa-arrow-up-right ms-2"></i
                ></a>
                </div>
            </div>
            </div>
        `;
    return card;
}

$(function () {
fetch('assets/data/donations.json')
    .then(response => response.json())  
    .then(data => {
        $('#donations_slider').empty();
        $.each(data, function (index, value) { 
            $.ajax({
                type: "get", 
                url: value.api_url,
                success: function (response) {
                    var card = renderCardDonation(
                        response.IMAGE,
                        value.title,
                        (response.total / response.target * 100),
                        response.total,
                        response.target,
                        value.url
                    );
                    $('#donations_slider').append(card);
                }
            });
        });
    })
    .catch(error => console.error('Error fetching JSON:', error));
});