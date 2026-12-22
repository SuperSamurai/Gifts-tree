const firebaseConfig = {
  apiKey: "AIzaSyC25dTzfyOjxr1mcTOyle2MsU89HjvMC_w",
  authDomain: "giftingtree-fc1e6.firebaseapp.com",
  databaseURL: "https://giftingtree-fc1e6-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "giftingtree-fc1e6",
  storageBucket: "giftingtree-fc1e6.firebasestorage.app",
  messagingSenderId: "489661595702",
  appId: "1:489661595702:web:2be0a92d9d14525a079897"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");


const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");


let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;


function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}


notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});


hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);


tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});


form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;

    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });

    form.reset();
    writeBox.close();
});


formCancel.addEventListener("click", function () {
    form.reset();
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});
