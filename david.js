const newsContainer = document.getElementById('newsContainer');
const newsInput = document.getElementById('newsInput');
const newsTypeSelect = document.getElementById('newsTypeSelect');
const contactEmail = document.getElementById('contactEmail');
const contactPhone = document.getElementById('contactPhone');
const contactCountry = document.getElementById('contactCountry');

let news = [];

function addNews() {
    const newsType = newsTypeSelect.value;
    const newsContent = newsInput.value;
    
    if (newsContent.trim() !== '') && newsType !== ' ') {
        const newNews = {
            type: newsType,
            content: newsContent,
            date: new Date().toLocaleString()
        };
        
        const newsHtml = `<div class="news-item">
            <h3>${newNews.date}</h3>
            <p>${newNews.content}</p>
        </div>`;
        
        newsContainer.innerHTML += newsHtml;
        newsInput.value = '';
        news.push(newNews);
    } else {
        alert('Please fill in all fields before adding news.');
    }
}

function submitContact() {
    const email = contactEmail.value;
    const phone = contactPhone.value;
    const country = contactCountry.value;
    
    if (email.trim() !== '' && phone.trim() !== '' && country.trim() !== '') {
        console.log(`Email: ${email}, Phone: ${phone}, Country: ${country}`);
        alert('Thank you for your message!');
    } else {
        alert('Please fill in all fields before sending.');
    }
}

// Function to toggle news type visibility
function toggleNewsType() {
    const type = this.value;
    const newsItems = document.querySelectorAll('.news-item');

    newsItems.forEach(item => {
        if (item.dataset.type === type