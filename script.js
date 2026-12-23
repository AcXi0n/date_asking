const giftStates = ['is-open', 'is-out'];
let currentGiftStates = 0;

const refuseSentences = ['Non', "Non c'est l'autre bouton 😅", 'Je le prends mal là 😑', "Même pas un petit espoir ? 🙇‍♂️", "Alors j'accepte mon sort ....."];
let currentRefuseSentence = 0;

const refuseAlterSizeRatio = 0.85;

function openGift(){
    var gift = document.querySelector('.gift');

    if(gift.classList.contains(giftStates[1])){
        return;
    }
    if(gift.classList.contains(giftStates[0])){
        gift.classList.add(giftStates[1]);
        setTimeout(() => goSection('section-propose'), 1200);
        return;
    }

    gift.classList.add(giftStates[0]);
}

function goSection(id){
    var sections = document.getElementsByTagName("section");
    for(section of sections){
        section.classList.remove('active');
    };
    var sectionGoTo = document.getElementById(id);
    sectionGoTo.classList.add('active');
};

function chooseIdea(button){
    var img = document.querySelector('#image-choix');
    img.src = button.dataset.image;
    img.alt = button.dataset.alt;
    goSection("section-date");
}

function nextRefuse(){
    if(currentRefuseSentence < refuseSentences.length - 1){
        var acceptButton = document.getElementById("acceptButton");
        var refuseButton = document.getElementById("refuseButton");

        // 1. Lire les tailles actuelles calculées en pixels
        const acceptStyle = getComputedStyle(acceptButton);
        const refuseStyle = getComputedStyle(refuseButton);

        let acceptFs = parseFloat(acceptStyle.fontSize);
        let refuseFs = parseFloat(refuseStyle.fontSize);

        // 2. Appliquer le ratio (agrandir accept, rétrécir refuse)
        acceptFs /= refuseAlterSizeRatio;
        refuseFs *= refuseAlterSizeRatio;

        acceptButton.style.fontSize = `${acceptFs}px`; // Agrandi le bouton oui        
        refuseButton.style.fontSize = `${refuseFs}px`; // Raptisse le bouton non        
        refuseButton.textContent = refuseSentences[++currentRefuseSentence]; // Change la phrase
    }    
}