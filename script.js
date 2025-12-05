function filterMenu() {
    // Obtener el valor de búsqueda y convertirlo a minúsculas
    const input = document.getElementById('searchInput');
    const filter = input.value.toUpperCase();
    
    // Obtener la lista principal de elementos del menú (<ul> con id="menuList")
    const ul = document.getElementById('menuList');
    
    // Obtener todos los elementos <li> de la lista principal
    const li = ul.getElementsByTagName('li');

    // Recorrer todos los elementos de la lista
    for (let i = 0; i < li.length; i++) {
        let a = li[i].getElementsByTagName('a')[0];
        
        // El filtro solo aplica a los <li> que contienen un <a> (los enlaces del menú)
        if (a) {
            let textValue = a.textContent || a.innerText;
            
            // Si el texto del enlace coincide con el filtro, lo muestra; si no, lo oculta
            if (textValue.toUpperCase().indexOf(filter) > -1) {
                li[i].style.display = "";
            } else {
                li[i].style.display = "none";
            }
        } 
        
        // También aseguramos que los títulos de sección se muestren si no hay filtro
        // o si su texto coincide
        if (li[i].classList.contains('section-title')) {
            let sectionText = li[i].textContent || li[i].innerText;
            if (sectionText.toUpperCase().indexOf(filter) > -1 || filter === "") {
                 li[i].style.display = "";
            } else {
                 li[i].style.display = "none";
            }
        }
        
        // Lógica para manejar submenús
        if (li[i].classList.contains('has-submenu')) {
            // Un elemento de submenú se oculta si todos sus subitems están ocultos
            let submenu = li[i].querySelector('.submenu');
            if (submenu) {
                let subitems = submenu.getElementsByTagName('li');
                let allHidden = true;
                
                // Si el filtro está vacío, mostramos todos los submenús
                if (filter === "") {
                    li[i].style.display = "";
                    continue; // Continuar al siguiente elemento principal
                }
                
                // Contar cuántos subitems coinciden con la búsqueda
                for (let j = 0; j < subitems.length; j++) {
                    let sub_a = subitems[j].getElementsByTagName('a')[0];
                    if (sub_a) {
                        let subTextValue = sub_a.textContent || sub_a.innerText;
                        if (subTextValue.toUpperCase().indexOf(filter) > -1) {
                            allHidden = false; // Al menos uno coincide
                            subitems[j].style.display = "";
                        } else {
                            subitems[j].style.display = "none";
                        }
                    }
                }
                
                // Mostrar u ocultar el elemento principal del submenú
                li[i].style.display = allHidden ? "none" : "";
            }
        }
    }
}