// =================================
// SMBR BLE JAVASCRIPT
// =================================


// BLE UUIDs from ESP32


const SERVICE_UUID =
"4fafc201-1fb5-459e-8fcc-c5c9c331914b";


const CHARACTERISTIC_UUID =
"beb5483e-36e1-4688-b7f5-ea07361b26a8";





let bluetoothDevice;

let characteristic;





// =================================
// CONNECT ESP32
// =================================


const connectBtn =
document.getElementById("connectBtn");



const statusText =
document.getElementById("statusText");



const statusDot =
document.getElementById("statusDot");





connectBtn.addEventListener(
"click",
async()=>{


try{


statusText.innerHTML =
"Searching ESP32...";



bluetoothDevice =
await navigator.bluetooth.requestDevice({

filters:[
{
name:"SMBR_ESP32"
}
],


optionalServices:[
SERVICE_UUID
]

});





const server =
await bluetoothDevice.gatt.connect();





const service =
await server.getPrimaryService(
SERVICE_UUID
);





characteristic =
await service.getCharacteristic(
CHARACTERISTIC_UUID
);





statusText.innerHTML =
"SMBR Connected";



statusDot.style.background =
"green";



connectBtn.innerHTML =
"Connected ✓";



console.log(
"BLE Connected"
);



}


catch(error){


console.log(error);



statusText.innerHTML =
"Connection Failed";


statusDot.style.background =
"red";



}


}

);







// =================================
// SEND MEDICINE DATA
// =================================


async function saveMedicine(slot)
{


if(!characteristic)
{


alert(
"Please connect ESP32 first"
);


return;


}




let name =
document.getElementById(
"name"+slot
).value;




let time =
document.getElementById(
"time"+slot
).value;




let quantity =
document.getElementById(
"qty"+slot
).value;





if(name=="")
{


alert(
"Enter medicine name"
);


return;


}





if(time=="")
{


alert(
"Select medicine time"
);


return;


}




// Convert command

let command =
"SET,"
+
slot
+
","
+
time
+
","
+
name
+
","
+
quantity;





console.log(command);





let encoder =
new TextEncoder();




await characteristic.writeValue(
encoder.encode(command)
);





alert(
"Medicine Saved Successfully ✓"
);



}