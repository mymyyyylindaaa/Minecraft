let atual = "Steve";

function trocaSkin(){
    const img = document.getElementById("skin");
    if (atual === "Steve"){
        img.src="alex.png";
        atual = "Alex";
    }else{
        img.src="steve.jpg";
        atual = "Steve";
    }
}

function mostrarStats(){
    const stats = document.getElementById("stats");
    stats.classList.toggle("hidden");
}