document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('convertBtn');

    btn.addEventListener('click', function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, {action: "convert_latex"});
                window.close();
            }
        });
    });
});
