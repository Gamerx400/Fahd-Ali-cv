let btnPrint = document.getElementById("print");
if(btnPrint){
  btnPrint.onclick = function(){
    window.print();
  }
}
let btnLink = document.getElementById("btnLink");
if(btnLink){
  btnLink.onclick = function(){
    window.location.href = "link.html";
  }
}

