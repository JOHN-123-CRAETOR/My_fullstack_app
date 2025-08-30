const form = document.getElementById("messageForm");
const input = document.getElementById("messageInput");
const responseDiv = document.getElementById("response");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const message = input.value;

    const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    });

    const data = await res.json();
    responseDiv.textContent = data.reply;
});