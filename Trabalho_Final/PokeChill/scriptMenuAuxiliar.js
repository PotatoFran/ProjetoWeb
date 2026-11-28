const menuAuxiliar = document.getElementById("menuAuxiliar");

document.getElementById("buttonMenuAuxiliar").addEventListener("click", () => {
    if (menuAuxiliar.style.display == 'flex')
    {
        menuAuxiliar.style.display = 'none';
    }
    else
    {
        menuAuxiliar.style.display = 'flex';
    }

});
