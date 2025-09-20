console.log('%c HI', 'color: firebrick')
const imgUrl = "https://dog.ceo/api/breeds/image/random/4"
const breedUrl = 'https://dog.ceo/api/breeds/list/all'
const imgContainer = document.getElementById('dog-image-container')
const breedContainer = document.getElementById('dog-breeds')
const dropdown = document.getElementById('breed-dropdown')
let breeds = []

document.addEventListener('DOMContentLoaded', function() {
    fetchImages()
    fetchBreeds()
})

function fetchImages() {
    fetch(imgUrl)
        .then(resp => resp.json())
        .then(data => {
            data.message.forEach(image => {
                const img = document.createElement('img')
                img.src = image
                imgContainer.appendChild(img)
            })
        })
}

function fetchBreeds() {
    fetch(breedUrl)
        .then(resp => resp.json())
        .then(data => {
            breeds = Object.keys(data.message)
            updateBreedList(breeds)
        })
}

function updateBreedList(breeds) {
    breedContainer.innerHTML = ''
    breeds.forEach(breed => {
        const li = document.createElement('li')
        li.textContent = breed
        li.addEventListener('click', function() {
            li.style.color = 'red'
        })
        breedContainer.appendChild(li)
    })
}

dropdown.addEventListener('change', function(event) {
    const selectedLetter = event.target.value
    const filteredBreeds = breeds.filter(breed => breed.startsWith(selectedLetter))
    updateBreedList(filteredBreeds)
})
