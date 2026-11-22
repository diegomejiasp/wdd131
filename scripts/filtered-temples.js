const button = document.querySelector('#menuButton');
const navigation = document.querySelector('nav');
const currentYear = document.querySelector('#currentyear');
const lastModified = document.querySelector('#lastModified');

currentYear.textContent = new Date().getFullYear();
lastModified.textContent = document.lastModified;

button.addEventListener('click', () => {
    button.classList.toggle('open');
    button.textContent = button.classList.contains('open') ? "✖" : "☰";
    navigation.classList.toggle('open');
    if (button.classList.contains('open')) {
        button.setAttribute('aria-expanded', 'true');
    } else {
        button.setAttribute('aria-expanded', 'false');
    }
});

const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl:
            "images/aba-nigeria-temple.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl:
            "images/manti-temple.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl:
            "images/payson-utah.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl:
            "images/yigo-guam.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl:
            "images/washington-dc.jpg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl:
            "images/lima-peru-temple.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl:
            "images/mexico-city.jpg"
    },

    {
        templeName: "Buenos Aires",
        location: "Buenos Aires, Argentina",
        dedicated: "1986, January, 17",
        area: 17687,
        imageUrl:
            "images/buenos-aires-temple.jpg"
    },
    {
        templeName: "Cordoba",
        location: "Cordoba, Argentina",
        dedicated: "2015, May, 17",
        area: 34369,
        imageUrl:
            "images/cordoba-temple.jpeg"
    },
    {
        templeName: "Salt lake city",
        location: "Salt Lake City, Utah, USA",
        dedicated: "1893, April, 6",
        area: 382207,
        imageUrl:
            "images/salt-lake-temple.jpg"
    },

];

const gallery = document.querySelector('.gallery');
const pageTitle = document.querySelector('h2');
const navLinks = document.querySelectorAll('nav a');

const oldTemples = temples.filter(temple => {
    const year = parseInt(temple.dedicated.split(',')[0]);
    return year < 1900;
});

const newTemples = temples.filter(temple => {
    const year = parseInt(temple.dedicated.split(',')[0]);
    return year > 2000;
});

const largeTemples = temples.filter(temple => {
    return temple.area > 90000;
});

const smallTemples = temples.filter(temple => {
    return temple.area < 10000;
});

function displayTemples(templeList) {
    gallery.innerHTML = '';
    templeList.forEach((temple) => {
        const templeCard = document.createElement('figure');
        templeCard.classList.add('temple-card');
        gallery.appendChild(templeCard);
        const title = document.createElement('h3');
        title.textContent = temple.templeName;
        templeCard.appendChild(title);
        const image = document.createElement('img');
        image.loading = 'lazy';
        image.setAttribute('src', temple.imageUrl);
        image.setAttribute('alt', `Image of ${temple.templeName}`);
        templeCard.appendChild(image);
        const location = document.createElement('p');
        location.textContent = `Location: ${temple.location}`;
        templeCard.appendChild(location);
        const dedicated = document.createElement('p');
        dedicated.textContent = `Dedicated: ${temple.dedicated}`;
        templeCard.appendChild(dedicated);
        const area = document.createElement('p');
        area.textContent = `Area: ${temple.area} sq ft`;
        templeCard.appendChild(area);
    });

}

displayTemples(temples);

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const filter = link.getAttribute('data-filter');
        switch (filter) {
            case 'home':
                displayTemples(temples);
                pageTitle.textContent = 'All Temples';
                break;
            case 'old':
                displayTemples(oldTemples);
                pageTitle.textContent = 'Old Temples';
                break;
            case 'new':
                displayTemples(newTemples);
                pageTitle.textContent = 'New Temples';
                break;
            case 'large':
                displayTemples(largeTemples);
                pageTitle.textContent = 'Large Temples';
                break;
            case 'small':
                displayTemples(smallTemples);
                pageTitle.textContent = 'Small Temples';
                break;
            default:
                displayTemples(temples);
                pageTitle.textContent = 'All Temples';
        }
    });
});