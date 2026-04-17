"""Lotka-Volterra Euler integrator
Usage: python compute.py
Generates a small JSON summary to stdout.
"""
import json
def simulate(x0,y0,alpha,beta,delta,gamma,T,dt):
    steps = int(T/dt)
    t=[]; X=[]; Y=[]
    x=float(x0); y=float(y0)
    for i in range(steps+1):
        time = i*dt
        t.append(time); X.append(x); Y.append(y)
        dx = alpha*x - beta*x*y
        dy = delta*x*y - gamma*y
        x = max(0.0, x + dt*dx)
        y = max(0.0, y + dt*dy)
    return {'t':t,'X':X,'Y':Y}

def main():
    # default parameters
    params = {'x0':40,'y0':9,'alpha':0.1,'beta':0.02,'delta':0.01,'gamma':0.1,'T':200.0,'dt':0.1}
    res = simulate(**params)
    out = {'params':params,'summary':{'final_x':res['X'][-1],'final_y':res['Y'][-1],'steps':len(res['t'])}}
    print(json.dumps(out,indent=2))

if __name__=='__main__':
    main()
