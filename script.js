import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getDatabase, ref, push, onChildAdded, set, onValue } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

// Kodi zako za siri (Zile zile za awali)
const firebaseConfig = {
  apiKey: "AIzaSyCiQBJlJw8fksYP-9QOb5ahBARumQxhIoY",
  authDomain: "family-squad-b642f.firebaseapp.com",
  databaseURL: "https://family-squad-b642f-default-rtdb.firebaseio.com",
  projectId: "family-squad-b642f",
  storageBucket: "family-squad-b642f.firebasestorage.app",
  messagingSenderId: "351192188610",
  appId: "1:351192188610:web:d1b22a9ad5a84072471d5b",
  measurementId: "G-4VVSJV5W1M"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Marejeo ya sehemu mbili: Chat na Fedha
const chatRef = ref(database, "ujumbe");
const salioRef = ref(database, "akiba/salio");

// --- SEHEMU YA FEDHA ---

// 1. Kusoma Salio kutoka Firebase kila likibadilika
onValue(salioRef, (snapshot) => {
    const data = snapshot.val();
    if (data !== null) {
        document.getElementById('salio-namba').innerHTML = data.toLocaleString(); // Inaonyesha namba kwa koma
    } else {
        // Kama database ni mpya, weka salio la kuanzia
        set(salioRef, 500000);
    }
});

// 2. Kazi ya Kuhifadhi Mapato/Matumizi
window.hifadhiTaarifa = function() {
    let maelezo = document.getElementById('maelezo').value;
    let kiasi = Number(document.getElementById('kiasi').value);
    let salioLaSasa = Number(document.getElementById('salio-namba').innerHTML.replace(/,/g, ''));

    if(maelezo == "" || kiasi == "") {
        alert("Tafadhali jaza maelezo na kiasi!");
    } else {
        let salioJipya = salioLaSasa + kiasi;
        
        // Hifadhi salio jipya Firebase
        set(salioRef, salioJipya);
        
        // Pia hifadhi rekodi ya muamala kwenye chat ili kila mtu aone
        push(chatRef, {
            mtumaji: "Mfumo wa Fedha",
            maandishi: `💰 ${maelezo} ya Tsh ${kiasi.toLocaleString()} yameongezwa. Salio jipya ni ${salioJipya.toLocaleString()}`,
            muda: Date.now()
        });

        document.getElementById('maelezo').value = "";
        document.getElementById('kiasi').value = "";
    }
}

// --- SEHEMU YA CHAT ---

window.tumaUjumbe = function() {
    let msgInput = document.getElementById('chat-input');
    let ujumbe = msgInput.value;
    if(ujumbe !== "") {
        push(chatRef, {
            mtumaji: "Mimi",
            maandishi: ujumbe,
            muda: Date.now()
        });
        msgInput.value = "";
    }
}

onChildAdded(chatRef, (data) => {
    const msg = data.val();
    let chatBox = document.getElementById('chat-box');
    let p = document.createElement('p');
    p.innerHTML = `<strong>${msg.mtumaji}:</strong> ${msg.maandishi}`;
    chatBox.appendChild(p);
    chatBox.scrollTop = chatBox.scrollHeight;
});