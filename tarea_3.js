let kWh = 250;
let Precio_por_Kilowatt = 0.15;

let Costo_base = kWh * Precio_por_Kilowatt;
let Impuesto = Costo_base * 0.10;
let Costo_total = Costo_base + Impuesto;

console.log(`Consumo : ${kWh} kWh\nCosto sin impuestos : $${Costo_base.toFixed(2)}\nImpuesto (10%) : $${Impuesto.toFixed(2)}\nCosto total a pagar : $${Costo_total.toFixed(2)}`);
