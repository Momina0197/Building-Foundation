import os from 'node:os';

function memory(){
    const oldCpu = os.cpus();

    setTimeout(() => {
       const newCpu = os.cpus();

       const usage = newCpu.map((cpu, i)=>{
        return{
            core : i,
            usage :  calculateCpu(oldCpu[i], newCpu[i])
        }
    })
    console.table(usage);
        
    }, 1000);
}

function calculateCpu(oldCpu,newCpu){
    const totalNew = Object.values(newCpu.times).reduce((a,b)=> a+b);
    const totalold = Object.values(oldCpu.times).reduce((a,b)=> a+b);

    const idle = newCpu.times.idle - oldCpu.times.idle;
    const total = totalNew - totalold;
    const used = total - idle;

    return ((used*100)/total).toFixed(2);
}
setInterval(memory,1000);
// hello