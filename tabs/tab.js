let aboutTabEl = document.getElementById("aboutTab");
let timeToVisitEl = document.getElementById("timeToVisit");
let attractionTabEl = document.getElementById("attractionTab");

function abtTab() {
    aboutTabEl.classList.remove("d-none");
    timeToVisitEl.classList.add('d-none')
    attractionTabEl.classList.add('d-none')
}

function timeVisit() {
    aboutTabEl.classList.add("d-none");
    timeToVisitEl.classList.remove('d-none')
    attractionTabEl.classList.add('d-none')
}

function attTab() {
    aboutTabEl.classList.add("d-none");
    timeToVisitEl.classList.add('d-none')
    attractionTabEl.classList.remove('d-none')
}