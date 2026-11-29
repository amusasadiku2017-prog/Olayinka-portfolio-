window.sendToWhatsApp = function() {
  var name = document.getElementById("c-name").value.trim();
  var service = document.getElementById("c-service").value.trim();
  var msg = document.getElementById("c-msg").value.trim();
  if (!name || !msg) {
    alert("Abeg put your Name and Message first");
    return;
  }
  var text = "Hi Olayinka, my name is " + name + ". I need: " + service + ". Details: " + msg;
  var url = "https://wa.me/2347047452883?text=" + encodeURIComponent(text);
  var sent = document.getElementById("sent-msg");
  if (sent) sent.style.display = "block";
  window.open(url, "_blank");
};
alert("Olayinka Portfolio loaded OK");
