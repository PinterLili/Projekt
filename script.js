function el(id){return document.getElementById(id)}

// sync range <-> number inputs
const pairs = [
  ['x0','x0_num'],['y0','y0_num'],['alpha','alpha_num'],['beta','beta_num'],['delta','delta_num'],['gamma','gamma_num'],['T','T_num'],['dt','dt_num']
];
pairs.forEach(([r,n])=>{
  const range=el(r), num=el(n);
  function fromRange(){
    num.value = range.value;
  }
  function fromNum(){
    // clamp
    let v = parseFloat(num.value);
    if(isNaN(v)) v = parseFloat(range.value);
    const mn = parseFloat(range.min||-1e9), mx = parseFloat(range.max||1e9);
    v = Math.max(mn, Math.min(mx, v));
    range.value = v; num.value = v;
  }
  range.addEventListener('input', fromRange);
  num.addEventListener('change', fromNum);
  fromRange();
});

function simulate(params){
  // Lotka-Volterra Euler
  const {x0,y0,alpha,beta,delta,gamma,T,dt} = params;
  const steps = Math.ceil(T/dt);
  const t=[]; const X=[]; const Y=[];
  let x= x0; let y=y0;
  for(let i=0;i<=steps;i++){
    const time = i*dt;
    t.push(time); X.push(x); Y.push(y);
    const dx = alpha*x - beta*x*y;
    const dy = delta*x*y - gamma*y;
    x = Math.max(0, x + dt*dx);
    y = Math.max(0, y + dt*dy);
  }
  return {t,X,Y};
}

const ctx = document.getElementById('chartCanvas').getContext('2d');
// make canvas crisp on high-DPI
const dpr = window.devicePixelRatio || 1;
ctx.canvas.style.width = '100%';
ctx.canvas.style.height = '400px';
ctx.canvas.width = Math.floor(ctx.canvas.clientWidth * dpr);
ctx.canvas.height = Math.floor(400 * dpr);
ctx.setTransform(dpr,0,0,dpr,0,0);

let chart = new Chart(ctx, {
  type: 'line', data: {labels: [], datasets:[
    {label:'Nyulak', data:[], borderColor:'#2e7d32', backgroundColor:'#2e7d32', fill:false, tension:0.2},
    {label:'Farkasok', data:[], borderColor:'#c62828', backgroundColor:'#c62828', fill:false, tension:0.2}
  ]}, options:{
    responsive:true,
    maintainAspectRatio:false,
    scales:{
      x:{display:true,title:{display:true,text:'Idő (hónap)'}},
      y:{display:true,title:{display:true,text:'Egyedszám'},
        ticks:{
          callback: function(value){ return Number.isInteger(value) ? value : Math.round(value); }
        }
      }
    }
  }
});

el('run').addEventListener('click',()=>{
  const params = {
    x0:parseFloat(el('x0').value), y0:parseFloat(el('y0').value),
    alpha:parseFloat(el('alpha').value), beta:parseFloat(el('beta').value),
    delta:parseFloat(el('delta').value), gamma:parseFloat(el('gamma').value),
    T:parseFloat(el('T').value), dt:parseFloat(el('dt').value)
  };
  const res = simulate(params);
  chart.data.labels = res.t;
  chart.data.datasets[0].data = res.X;
  chart.data.datasets[1].data = res.Y;

  // adjust y-axis tick spacing: choose integer step sizes (1, 10, 100)
  const maxY = Math.max(...res.X, ...res.Y);
  let step = 1;
  if (maxY > 200) step = 100;
  else if (maxY > 50) step = 10;
  else step = 1;
  const roundedMax = Math.ceil(maxY / step) * step;
  // enforce integer ticks and bounds
  chart.options.scales.y.ticks.stepSize = step;
  chart.options.scales.y.min = 0;
  chart.options.scales.y.max = roundedMax;
  chart.options.scales.y.ticks.callback = function(v){ return Math.round(v).toString(); };
  chart.update();
});

el('export').addEventListener('click',()=>{
  const params = {
    x0:parseFloat(el('x0').value), y0:parseFloat(el('y0').value),
    alpha:parseFloat(el('alpha').value), beta:parseFloat(el('beta').value),
    delta:parseFloat(el('delta').value), gamma:parseFloat(el('gamma').value),
    T:parseFloat(el('T').value), dt:parseFloat(el('dt').value)
  };
  const res = simulate(params);
  const blob = new Blob([JSON.stringify({params,res},null,2)],{type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='lv_simulation.json'; a.click();
  URL.revokeObjectURL(url);
});
