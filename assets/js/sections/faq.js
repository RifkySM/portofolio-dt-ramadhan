var renderFaqCard = (question, answer, index) => {
    var card = `
    <div class="accordion-card">
        <div class="accordion-header" id="collapse-item-${index}">
        <button
            class="accordion-button"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapse-${index}"
            aria-expanded="true"
            aria-controls="collapse-${index}"
        >
            ${question}
        </button>
        </div>
        <div
        id="collapse-${index}"
        class="accordion-collapse collapse ${index === 0 ? 'show' : ''}"
        aria-labelledby="collapse-item-${index}"
        data-bs-parent="#faqAccordion"
        >
        <div class="accordion-body">
            <p class="faq-text">
            ${answer}
            </p>
        </div>
        </div>
    </div>
    `; 
    return card;
}
$(document).ready(function () {
    fetch('assets/data/faq.json')
    .then(response => response.json())  
    .then(data => {
        $('#faqAccordion').empty();
        $.each(data, function (index, value) { 
            $('#faqAccordion').append(renderFaqCard(value.question, value.answer, index));
        });
    })
    .catch(error => console.error('Error fetching JSON:', error));
});