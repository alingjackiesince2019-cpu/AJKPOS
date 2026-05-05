const API_URL="https://script.google.com/macros/s/AKfycbx8xbexqCGev5Gjk49CNFsSeYHdWXCWGy0N30NyjHjXzCRRvW8or_LMXWrsm0cUYubErQ/exec";

function sendSale(item,quantity,total){fetch(API_URL,{method:"POST",
body:JSON.stringify({
	item:item,
	quantity:quantity,
	total:total
})
}).then(res=>res.json()).then(data+>{console.log("Saved:",data);
alert("sale saved to google sheets!");
}).catch(err=>console.erroe(err));

function recordSale(){
	let item = "Burger";
	let quantity = 1;
	let total = 100;
	
	sendSale(item,quantity,total);
}
