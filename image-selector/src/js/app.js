const images = [
    'image1.jpg',
    'image2.jpg',
    'image3.jpg',
    'image4.jpg',
    'image5.jpg'
];

const imageContainer = document.getElementById('image-container');
const selectionInput = document.getElementById('selection-input');
const selectButton = document.getElementById('select-button');
const selectedImagesContainer = document.getElementById('selected-images');

function displayImages() {
    images.forEach((image, index) => {
        const imgElement = document.createElement('img');
        imgElement.src = `images/${image}`;
        imgElement.alt = `Image ${index + 1}`;
        imgElement.classList.add('image-item');
        imgElement.dataset.index = index;
        imageContainer.appendChild(imgElement);
    });
}

function selectImages() {
    const selectedNumbers = selectionInput.value.split(',').map(num => parseInt(num.trim()) - 1);
    selectedImagesContainer.innerHTML = '';

    selectedNumbers.forEach(num => {
        if (num >= 0 && num < images.length) {
            const imgElement = document.createElement('img');
            imgElement.src = `images/${images[num]}`;
            imgElement.alt = `Selected Image ${num + 1}`;
            imgElement.classList.add('selected-image');
            selectedImagesContainer.appendChild(imgElement);
        }
    });
}

selectButton.addEventListener('click', selectImages);
window.onload = displayImages;

document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.image-item');
    const selectedList = document.getElementById('selected-images');
    const copyBtn = document.getElementById('copy-selection');
    const clearBtn = document.getElementById('clear-selection');

    const selected = new Set();

    function renderSelected() {
        selectedList.innerHTML = '';
        Array.from(selected).sort((a,b)=>a-b).forEach(i => {
            const li = document.createElement('li');
            li.textContent = i;
            selectedList.appendChild(li);
        });
    }

    items.forEach(item => {
        // add badge element
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = '✓';
        item.appendChild(badge);

        item.addEventListener('click', () => {
            const idx = Number(item.dataset.index);
            if (selected.has(idx)) {
                selected.delete(idx);
                item.classList.remove('selected');
            } else {
                selected.add(idx);
                item.classList.add('selected');
            }
            renderSelected();
        });
    });

    copyBtn.addEventListener('click', async () => {
        const arr = Array.from(selected).sort((a,b)=>a-b);
        const text = arr.join(' ');
        try {
            await navigator.clipboard.writeText(text);
            copyBtn.textContent = 'Copied!';
            setTimeout(()=> copyBtn.textContent = 'Copy selection', 1200);
        } catch (e) {
            alert('Copy to clipboard failed. Selection: ' + text);
        }
    });

    clearBtn.addEventListener('click', () => {
        selected.clear();
        items.forEach(i => i.classList.remove('selected'));
        renderSelected();
    });
});