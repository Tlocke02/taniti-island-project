let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    if (slides.length > 0) {
        for (let i = 0; i < slides.length; i++) { slides[i].style.display = "none"; }
        slideIndex++;
        if (slideIndex > slides.length) { slideIndex = 1; }
        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 4500);
    }
}

function runSearch() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    if (q.includes("stay") || q.includes("hotel") || q.includes("lodging")) window.location.href = "lodging.html";
    else if (q.includes("eat") || q.includes("food") || q.includes("dining")) window.location.href = "dining.html";
    else if (q.includes("volcano") || q.includes("hike") || q.includes("activities")) window.location.href = "activities.html";
    else if (q.includes("bus") || q.includes("car") || q.includes("transport")) window.location.href = "transport.html";
    else if (q.includes("money") || q.includes("power") || q.includes("age") || q.includes("faq")) window.location.href = "faq.html";
    else alert("Search results for '" + q + "' coming soon!");
}

document.addEventListener("DOMContentLoaded", showSlides);