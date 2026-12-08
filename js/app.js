const toast=document.querySelector("#toast");
let toastTimer;
function notify(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1800);
}
const billingButtons=[...document.querySelectorAll(".billing-option")];
function setBilling(period){
  billingButtons.forEach(button=>{
    const active=button.dataset.period===period;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",String(active));
  });
  document.querySelectorAll(".premium-price strong").forEach(price=>{
    const amount=price.dataset[period];
    price.textContent=`$${Number(amount).toLocaleString("en-US")}`;
  });
  document.querySelectorAll(".period-label").forEach(label=>label.textContent=period==="monthly"?"month":"year");
  notify(period==="monthly"?"Monthly billing selected":"Yearly billing selected");
}
billingButtons.forEach(button=>button.addEventListener("click",()=>setBilling(button.dataset.period)));

document.querySelectorAll("[data-plan]").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll("[data-plan]").forEach(item=>item.classList.remove("selected"));
    document.querySelectorAll(".premium-card").forEach(card=>card.classList.remove("selected"));
    button.classList.add("selected");
    const card=button.closest(".premium-card");
    if(card)card.classList.add("selected");
    notify(`${button.dataset.plan} plan selected`);
  });
});
