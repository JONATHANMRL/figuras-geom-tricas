const PI = 3.1416;
function redondear(x){ return Number.parseFloat(x).toFixed(2); }
function calcularCuadrado(e){
  e.preventDefault();
  const a = Number(document.getElementById('lado').value);
  if(!(a>0)){ alert('Ingrese un lado válido'); return false; }
  const area = a*a; const per = 4*a;
  document.getElementById('salida-cuadrado').textContent =
    `Lado a = ${a}\nÁrea = a² = ${redondear(area)}\nPerímetro = 4a = ${redondear(per)}`;
  return false;
}
function calcularRectangulo(e){
  e.preventDefault();
  const a = Number(document.getElementById('base').value);
  const b = Number(document.getElementById('altura').value);
  if(!(a>0 && b>0)){ alert('Ingrese base y altura válidas'); return false; }
  const area = a*b; const per = 2*(a+b);
  document.getElementById('salida-rectangulo').textContent =
    `Base a = ${a}, Altura b = ${b}\nÁrea = a×b = ${redondear(area)}\nPerímetro = 2(a+b) = ${redondear(per)}`;
  return false;
}
function calcularTriangulo(e){
  e.preventDefault();
  const b = Number(document.getElementById('baseT').value);
  const h = Number(document.getElementById('alturaT').value);
  if(!(b>0 && h>0)){ alert('Ingrese base y altura válidas'); return false; }
  const area = (b*h)/2;
  document.getElementById('salida-triangulo').textContent =
    `Base b = ${b}, Altura h = ${h}\nÁrea = (b×h)/2 = ${redondear(area)}`;
  return false;
}
function calcularEsfera(e){
  e.preventDefault();
  const r = Number(document.getElementById('radio').value);
  if(!(r>0)){ alert('Ingrese un radio válido'); return false; }
  const area = 4*PI*r*r;
  document.getElementById('salida-esfera').textContent =
    `Radio r = ${r}\nÁrea superficial = 4πr² = ${redondear(area)} (π=${PI})`;
  return false;
}
function capturarVector(){
  const v = []; let i = 0;
  while(i < 10){
    const entrada = prompt(`Ingresa el número #${i+1}:`);
    if(entrada === null) return;
    const n = Number(String(entrada).trim().replace(',', '.'));
    if(Number.isFinite(n)){ v.push(n); i++; } else { alert('Valor inválido, intenta de nuevo.'); }
  }
  const invertido = [...v].reverse();
  document.getElementById('salida-vector').textContent =
    `Vector original: [${v.join(', ')}]\nVector en orden inverso: [${invertido.join(', ')}]`;
}
