/*==================================================
        CUSTOMER DATABASE
==================================================*/

let customers = [

    {

        id:1,

        name:"Sarah Martin",

        phone:"(806) 555-1234",

        email:"sarah@email.com",

        pieces:3,

        totalSpent:245,

        lastVisit:"July 15",

        status:"VIP"

    },

    {

        id:2,

        name:"Emily Rogers",

        phone:"(806) 555-8899",

        email:"emily@email.com",

        pieces:2,

        totalSpent:160,

        lastVisit:"July 10",

        status:"Returning"

    },

    {

        id:3,

        name:"Jessica Taylor",

        phone:"(806) 555-9012",

        email:"jess@email.com",

        pieces:1,

        totalSpent:75,

        lastVisit:"July 2",

        status:"New"

    },

    {

        id:4,

        name:"Madison Lee",

        phone:"(806) 555-4477",

        email:"madison@email.com",

        pieces:5,

        totalSpent:520,

        lastVisit:"July 12",

        status:"VIP"

    }

];
/*==================================================
        EDIT TRACKER
==================================================*/

let editingCustomerId = null;
/*==================================================
        INVENTORY DATABASE
==================================================*/

let inventory = [

    {

        id: 1,

        item: "Gold Filled Paperclip Chain",

        category: "Chain",

        stock: "18 ft",

        cost: "$6.50 / ft",

        retail: "$85 Bracelet",

        status: "In Stock"

    },

    {

        id: 2,

        item: "Sterling Silver Chain",

        category: "Chain",

        stock: "12 ft",

        cost: "$5.20 / ft",

        retail: "$75 Bracelet",

        status: "In Stock"

    },

    {

        id: 3,

        item: "Satellite Chain",

        category: "Chain",

        stock: "4 ft",

        cost: "$7.25 / ft",

        retail: "$95 Bracelet",

        status: "Low Stock"

    },

    {

        id: 4,

        item: "Cow Skull Charm",

        category: "Charm",

        stock: "2",

        cost: "$5.00",

        retail: "$20",

        status: "Reorder"

    }

];
/*==================================================
        RENDER CUSTOMERS
==================================================*/

function renderCustomers(){

    const table = document.querySelector(".customer-table tbody");

    if(!table) return;

    table.innerHTML = "";
const search = document.getElementById("customerSearch").value.toLowerCase();
   customers
    .filter(customer =>
        customer.name.toLowerCase().includes(search) ||
        customer.phone.toLowerCase().includes(search) ||
        customer.email.toLowerCase().includes(search)
    )
    .forEach(customer=>{
        table.innerHTML += `

        <tr>

            <td>${customer.name}</td>

            <td>${customer.phone}</td>

            <td>${customer.email}</td>

            <td>${customer.pieces}</td>

            <td>$${customer.totalSpent}</td>

            <td>${customer.lastVisit}</td>

            <td>

                <span class="badge ${customer.status.toLowerCase()}">

                    ${customer.status}

                </span>

            </td>
<td>

    <button class="edit-btn" onclick="editCustomer(${customer.id})">

        <i class="fas fa-pen"></i>

    </button>

    <button class="delete-btn" onclick="deleteCustomer(${customer.id})">

        <i class="fas fa-trash"></i>

    </button>

</td>
        </tr>

        `;

    });

}
/*==================================================
        RENDER INVENTORY
==================================================*/

function renderInventory(){

    const table = document.querySelector(".inventory-table tbody");

    if(!table) return;

    table.innerHTML = "";
const search = document.getElementById("inventorySearch").value.toLowerCase();
        
    inventory
    .filter(item =>
        item.item.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search) ||
        item.status.toLowerCase().includes(search)
    )
    .forEach(item=>{

        table.innerHTML += `

        <tr>

            <td>${item.item}</td>

            <td>${item.category}</td>

            <td>${item.stock}</td>

            <td>${item.cost}</td>

            <td>${item.retail}</td>

            <td>

                <span class="badge ${item.status.toLowerCase().replace(/\s/g,"-")}">

                    ${item.status}

                </span>

            </td>

        </tr>

        `;

    });

}
/*==================================================
        FOREVER LINKED DASHBOARD
==================================================*/
document.addEventListener("DOMContentLoaded", () => {

    initializeDashboard();

    initializeCharts();

    setTimeout(() => {

        animateProgressBars();

    },800);

});
/*==================================================
        INITIALIZE
==================================================*/

function initializeDashboard(){

    updateGreeting();

    updateDate();

    animateDashboardNumbers();

    renderCustomers();

renderInventory();

initializeCustomerModal();

initializeInventoryModal();
}
/*==================================================
        INVENTORY MODAL
==================================================*/

function initializeInventoryModal(){

    const openButton = document.getElementById("openInventoryModal");

    const modal = document.getElementById("inventoryModal");

    const closeButton = document.getElementById("closeInventoryModal");

    if(openButton){

        openButton.addEventListener("click",()=>{

            modal.style.display="flex";

        });

    }

    if(closeButton){

        closeButton.addEventListener("click",()=>{

            modal.style.display="none";

        });

    }

    window.addEventListener("click",(event)=>{

        if(event.target===modal){

            modal.style.display="none";

        }

    });

}
/*==================================================
        SAVE INVENTORY ITEM
==================================================*/

document.getElementById("saveInventory").addEventListener("click", saveInventory);

function saveInventory(){

    const item = document.getElementById("inventoryItem").value.trim();

    const category = document.getElementById("inventoryCategory").value.trim();

    const stock = document.getElementById("inventoryStock").value.trim();

    const cost = document.getElementById("inventoryCost").value.trim();

    const retail = document.getElementById("inventoryRetail").value.trim();

    const status = document.getElementById("inventoryStatus").value;

    if(!item){

        alert("Please enter an item name.");

        return;

    }

    const newItem = {

        id: Date.now(),

        item,

        category,

        stock,

        cost,

        retail,

        status

    };

    inventory.push(newItem);

    renderInventory();

    document.getElementById("inventoryItem").value = "";

    document.getElementById("inventoryCategory").value = "";

    document.getElementById("inventoryStock").value = "";

    document.getElementById("inventoryCost").value = "";

    document.getElementById("inventoryRetail").value = "";

    document.getElementById("inventoryStatus").selectedIndex = 0;

    document.getElementById("inventoryModal").style.display = "none";

}
/*==================================================
        GREETING
==================================================*/

function updateGreeting(){

    const hour = new Date().getHours();

    let greeting = "Welcome";

    if(hour < 12){

        greeting = "Good Morning";

    }

    else if(hour < 18){

        greeting = "Good Afternoon";

    }

    else{

        greeting = "Good Evening";

    }

    const title = document.querySelector(".header-left h1");

    if(title){

        title.innerHTML = `${greeting}, Kylie 👋`;

    }

}

/*==================================================
        DATE
==================================================*/

function updateDate(){

    const today = new Date();

    const options = {

        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"

    };

    const formattedDate = today.toLocaleDateString("en-US", options);

    const date = document.getElementById("todayDate");

    if(date){

        date.textContent = formattedDate;

    }

}

/*==================================================
        ANIMATED COUNTERS
==================================================*/

function animateValue(element,start,end,duration,prefix="",suffix=""){

    let startTimestamp = null;

    function step(timestamp){

        if(!startTimestamp){

            startTimestamp = timestamp;

        }

        const progress = Math.min((timestamp-startTimestamp)/duration,1);

        const value = Math.floor(progress*(end-start)+start);

        element.textContent = `${prefix}${value.toLocaleString()}${suffix}`;

        if(progress < 1){

            window.requestAnimationFrame(step);

        }

    }

    window.requestAnimationFrame(step);

}

function animateDashboardNumbers(){

    const stats=[

        {
            id:"todaySales",
            start:0,
            end:420,
            prefix:"$"
        },

        {
            id:"monthSales",
            start:0,
            end:6420,
            prefix:"$"
        },

        {
            id:"appointments",
            start:0,
            end:4
        },

        {
            id:"customerCount",
            start:0,
            end:128
        },

        {
            id:"inventoryValue",
            start:0,
            end:3245,
            prefix:"$"
        },

        {
            id:"monthlyExpenses",
            start:0,
            end:1187,
            prefix:"$"
        }

    ];

    stats.forEach(stat=>{

        const element=document.getElementById(stat.id);

        if(element){

            animateValue(

                element,

                stat.start,

                stat.end,

                1800,

                stat.prefix || "",

                stat.suffix || ""

            );

        }

    });

}
/*==================================================
        CHARTS
==================================================*/

function initializeCharts(){

    createRevenueChart();

    createAppointmentChart();

    createSalesBreakdownChart();

}

/*==================================================
        MONTHLY REVENUE
==================================================*/

function createRevenueChart(){

    const canvas = document.getElementById("revenueChart");

    if(!canvas) return;

    new Chart(canvas,{

        type:"line",

        data:{

            labels:[
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul"
            ],

            datasets:[{

                label:"Revenue",

                data:[
                    1800,
                    2600,
                    3400,
                    3000,
                    4200,
                    5100,
                    6420
                ],

                borderColor:"#D4AF37",

                backgroundColor:"rgba(212,175,55,.12)",

                fill:true,

                tension:.35,

                borderWidth:3,

                pointRadius:5,

                pointBackgroundColor:"#D4AF37"

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    labels:{

                        color:"#ffffff"

                    }

                }

            },

            scales:{

                x:{

                    ticks:{

                        color:"#cccccc"

                    },

                    grid:{

                        color:"rgba(255,255,255,.05)"

                    }

                },

                y:{

                    ticks:{

                        color:"#cccccc"

                    },

                    grid:{

                        color:"rgba(255,255,255,.05)"

                    }

                }

            }

        }

    });

}
/*==================================================
        SALES BREAKDOWN
==================================================*/

function createSalesBreakdownChart(){

    const canvas = document.getElementById("salesBreakdown");

    if(!canvas) return;

    new Chart(canvas,{

        type:"doughnut",

        data:{

            labels:[

                "Bracelets",
                "Anklets",
                "Charms",
                "Necklaces"

            ],

            datasets:[{

                data:[

                    52,
                    23,
                    15,
                    10

                ],

                backgroundColor:[

                    "#D4AF37",
                    "#B88A2A",
                    "#8A6A1F",
                    "#444444"

                ],

                borderColor:"#111111",

                borderWidth:2

            }]

        },
         options:{

            responsive:true,

            maintainAspectRatio:true,

            aspectRatio:1,

            cutout:"68%",

            plugins:{

                legend:{

                    position:"right",

                    labels:{

                        color:"#ffffff",

                        padding:18,

                        font:{

                            family:"Poppins",

                            size:13

                        },

                        boxWidth:18,

                        boxHeight:18

                    }

                }

            }

        }

    });

}
       
/*==================================================
        WEEKLY APPOINTMENTS
==================================================*/

function createAppointmentChart(){

    const canvas = document.getElementById("appointmentChart");

    if(!canvas) return;

    new Chart(canvas,{

        type:"bar",

        data:{

            labels:[

                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"

            ],

            datasets:[{

                label:"Appointments",

                data:[

                    4,
                    6,
                    3,
                    7,
                    5,
                    9,
                    2

                ],

                backgroundColor:[

                    "#D4AF37",
                    "#D4AF37",
                    "#D4AF37",
                    "#D4AF37",
                    "#D4AF37",
                    "#F4D35E",
                    "#D4AF37"

                ],

                borderRadius:10,

                borderSkipped:false,

                maxBarThickness:40

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    display:false

                }

            },

            scales:{

                x:{

                    ticks:{

                        color:"#cccccc",

                        font:{

                            family:"Poppins"

                        }

                    },

                    grid:{

                        display:false

                    }

                },

                y:{

                    beginAtZero:true,

                    ticks:{

                        color:"#cccccc",

                        stepSize:2,

                        font:{

                            family:"Poppins"

                        }

                    },

                    grid:{

                        color:"rgba(255,255,255,.05)"

                    }

                }

            }

        }

    });

}
/*==================================================
        ANIMATE PROGRESS BARS
==================================================*/

function animateProgressBars(){

    const bars=[

        {
            selector:".revenue-progress",
            width:"70%"
        },

        {
            selector:".appointment-progress",
            width:"80%"
        },

        {
            selector:".inventory-progress",
            width:"92%"
        },

        {
            selector:".progress-fill.revenue",
            width:"70%"
        },

        {
            selector:".progress-fill.appointments",
            width:"75%"
        },

        {
            selector:".progress-fill.inventory",
            width:"92%"
        },

        {
            selector:".progress-fill.customers",
            width:"64%"
        }

    ];

    bars.forEach(bar=>{

        const element=document.querySelector(bar.selector);

        if(element){

            element.style.width="0%";

            setTimeout(()=>{

                element.style.transition="width 1.5s ease";

                element.style.width=bar.width;

            },200);

        }

    });

}
/*==================================================
        CUSTOMER MODAL
==================================================*/

function initializeCustomerModal(){

    const openButton = document.querySelector(".customers-section .primary-btn");

    const modal = document.getElementById("customerModal");

    const closeButton = document.getElementById("closeCustomerModal");

    if(openButton){

        openButton.addEventListener("click",()=>{

            modal.style.display="flex";

        });

    }

    if(closeButton){

        closeButton.addEventListener("click",()=>{

            modal.style.display="none";

        });

    }

    window.addEventListener("click",(event)=>{

        if(event.target===modal){

            modal.style.display="none";

        }

    });

}
/*==================================================
        SAVE CUSTOMER
==================================================*/
document.getElementById("saveCustomer").addEventListener("click", saveCustomer);

function saveCustomer(){

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const pieces = Number(document.getElementById("customerPieces").value);
    const totalSpent = Number(document.getElementById("customerSpent").value);
    const status = document.getElementById("customerStatus").value;

    if(!name){
        alert("Please enter the customer's name.");
        return;
    }

    const today = new Date();

    const lastVisit = today.toLocaleDateString("en-US",{
        month:"long",
        day:"numeric"
    });

    if(editingCustomerId){

        const customer = customers.find(c => c.id === editingCustomerId);

        customer.name = name;
        customer.phone = phone;
        customer.email = email;
        customer.pieces = pieces;
        customer.totalSpent = totalSpent;
        customer.status = status;
        customer.lastVisit = lastVisit;

        editingCustomerId = null;

    } else {

        customers.push({
            id: Date.now(),
            name,
            phone,
            email,
            pieces,
            totalSpent,
            lastVisit,
            status
        });

    }

    renderCustomers();

    document.getElementById("customerName").value = "";
document.getElementById("customerPhone").value = "";
document.getElementById("customerEmail").value = "";
document.getElementById("customerPieces").value = "";
document.getElementById("customerSpent").value = "";
document.getElementById("customerStatus").selectedIndex = 0;

document.getElementById("customerModalTitle").textContent = "Add Customer";
document.getElementById("saveCustomer").textContent = "Save Customer";

document.getElementById("customerModal").style.display = "none";
}
/*==================================================
        DELETE CUSTOMER
==================================================*/

function deleteCustomer(id){

    if(!confirm("Delete this customer?")) return;

    customers = customers.filter(customer => customer.id !== id);

    renderCustomers();

}
/*==================================================
        EDIT CUSTOMER
==================================================*/

function editCustomer(id){

    const customer = customers.find(customer => customer.id === id);

    if(!customer) return;

    editingCustomerId = id;

    document.getElementById("customerName").value = customer.name;
    document.getElementById("customerPhone").value = customer.phone;
    document.getElementById("customerEmail").value = customer.email;
    document.getElementById("customerPieces").value = customer.pieces;
    document.getElementById("customerSpent").value = customer.totalSpent;
    document.getElementById("customerStatus").value = customer.status;

    document.getElementById("customerModalTitle").textContent = "Edit Customer";
    document.getElementById("saveCustomer").textContent = "Update Customer";

    document.getElementById("customerModal").style.display = "flex";

}
/*==================================================
        LIVE CUSTOMER SEARCH
==================================================*/

const customerSearch = document.getElementById("customerSearch");

if (customerSearch) {

    customerSearch.addEventListener("input", () => {

        renderCustomers();

    });

}
/*==================================================
        LIVE INVENTORY SEARCH
==================================================*/

const inventorySearch = document.getElementById("inventorySearch");

if (inventorySearch) {

    inventorySearch.addEventListener("input", () => {

        renderInventory();

    });

}
