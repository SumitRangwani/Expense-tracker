let data = JSON.parse(localStorage.getItem("data")) || [];
let chart;

function addTransaction() {
    const type = document.getElementById("type").value;
    const desc = document.getElementById("desc").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    if(desc === "" || amount === "") return;

    data.push({ type, desc, amount: parseFloat(amount), category });
    localStorage.setItem("data", JSON.stringify(data));
    updateUI();
}

function deleteItem(i) {
    data.splice(i,1);
    localStorage.setItem("data", JSON.stringify(data));
    updateUI();
}

function updateUI() {
    const list = document.getElementById("list");
    const balance = document.getElementById("balance");
    const income = document.getElementById("income");
    const expense = document.getElementById("expense");
    const centerTotal = document.getElementById("centerTotal");

    list.innerHTML = "";
    let inc=0, exp=0, cat={};

    data.forEach((d,i)=>{
        if(d.type==="income") inc+=d.amount;
        else{
            exp+=d.amount;
            cat[d.category]=(cat[d.category]||0)+d.amount;
        }

        const li=document.createElement("li");
        li.innerHTML=`<span>${d.desc}<br><small>${d.category}</small></span>
        <strong>${d.type==="income"?"+":"-"}₹${d.amount}</strong>
        <button onclick="deleteItem(${i})">✕</button>`;
        list.appendChild(li);
    });

    balance.innerText="₹"+(inc-exp);
    income.innerText="₹"+inc;
    expense.innerText="₹"+exp;
    centerTotal.innerText="₹"+exp;

    updateChart(cat);
    updateSummary(cat);
}

function updateChart(data){
    const ctx=document.getElementById("chart");
    if(chart) chart.destroy();

    chart=new Chart(ctx,{
        type:'doughnut',
        data:{
            labels:Object.keys(data),
            datasets:[{
                data:Object.values(data),
                backgroundColor:["#14b8a6","#38bdf8","#f59e0b","#f43f5e"]
            }]
        },
        options:{cutout:"70%",plugins:{legend:{position:"bottom"}}}
    });
}

function updateSummary(cat){
    const s=document.getElementById("summary");
    s.innerHTML="";
    for(let k in cat){
        const d=document.createElement("div");
        d.className="summary-card";
        d.innerHTML=`${k}<br>₹${cat[k]}`;
        s.appendChild(d);
    }
}

function toggleDark(){
    document.body.classList.toggle("light");
}

updateUI();