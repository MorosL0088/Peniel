// Muestra las fotos 1.jpg, 2.jpg, ... 12.jpg que existan en la carpeta
const g = document.querySelector('.galeria');
for (let i = 1; i <= 12; i++) {
  const img = new Image();
  img.alt = `Foto ${i} de ${g.dataset.nombre}`;
  img.style.order = i;
  img.onload = () => {
    g.append(img);
    document.querySelector('.vacio').hidden = true;
  };
  img.src = `${g.dataset.carpeta}/${i}.jpg`;
}
