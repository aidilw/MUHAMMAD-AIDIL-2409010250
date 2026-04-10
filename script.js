document.getElementById("formPinjam").addEventListener("submit", function(e){
    e.preventDefault();

    let nama = nama.value;
    let email = email.value;
    let telp = telp.value;

    let valid = true;

    if(nama === ""){
        errNama.innerText = "Nama wajib diisi";
        valid = false;
    } else errNama.innerText = "";

    if(!email.includes("@")){
        errEmail.innerText = "Email tidak valid";
        valid = false;
    } else errEmail.innerText = "";

    if(telp <= 0){
        errTelp.innerText = "Nomor harus positif";
        valid = false;
    } else errTelp.innerText = "";

    if(valid){
        alert("Berhasil!");
    }
});

let data = ["HTML","CSS","JS","Python"];

function tampil(){
    list.innerHTML = "";
    data.forEach((item,i)=>{
        list.innerHTML += `<li>${item}<button onclick="hapus(${i})">X</button></li>`;
    });
}

function tambahItem(){
    if(newItem.value !== ""){
        data.push(newItem.value);
        newItem.value="";
        tampil();
    }
}

function hapus(i){
    data.splice(i,1);
    tampil();
}

tampil();