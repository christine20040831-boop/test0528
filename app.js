function simulate(role) {
    const consoleDiv = document.getElementById('console');
    consoleDiv.innerHTML = `🧠 思考中: ${role}...`;
    setTimeout(() => {
        consoleDiv.innerHTML = `✅ 執行完成: { "role": "${role}", "status": "success" }`;
    }, 1500);
}

function copyCode() {
    alert("Copied!");
}

document.getElementById('hours').addEventListener('input', (e) => {
    document.getElementById('hours-display').innerText = e.target.value;
});
