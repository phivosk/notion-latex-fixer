console.log("Notion LaTeX Fixer loaded. Press Alt + M or use the extension.");

document.addEventListener('keydown', function(e) {
    if (e.altKey && e.key === 'm') {
        e.preventDefault();
        processNextEquation();
    }
});

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === "convert_latex") {
        processNextEquation();
    }
});

function processNextEquation() {
    const textNodes = getTextNodes(document.body);
    const regex = /(\$\$[\s\S]*?\$\$)|(\$[^$]+\$)/;

    for (let node of textNodes) {
        const match = regex.exec(node.textContent);
        
        if (match) {
            console.log("Equation found:", match[0]);
            
            const selection = window.getSelection();
            const range = document.createRange();
            
            const start = match.index;
            const end = match.index + match[0].length; 
            
            range.setStart(node, start);
            range.setEnd(node, end);
            
            selection.removeAllRanges();
            selection.addRange(range);
            
            if (node.parentElement) {
                node.parentElement.focus();
            }

            const shortcutEvent = new KeyboardEvent('keydown', {
                key: 'e',
                code: 'KeyE',
                keyCode: 69,
                ctrlKey: true,
                shiftKey: true,
                bubbles: true,
                cancelable: true
            });
            
            setTimeout(() => {
                document.activeElement.dispatchEvent(shortcutEvent);
                
                setTimeout(() => {
                    const enterEvent = new KeyboardEvent('keydown', {
                        key: 'Enter',
                        code: 'Enter',
                        keyCode: 13,
                        bubbles: true,
                        cancelable: true
                    });
                    document.activeElement.dispatchEvent(enterEvent);
                    
                }, 100); 
            }, 50);

            return;
        }
    }
    
    console.log("No other equation ($...$ or $$...$$) found.");
}

function getTextNodes(node) {
    let textNodes = [];
    if (node.nodeType === 3) { 
        if (node.textContent.includes('$')) {
            textNodes.push(node);
        }
    } else {
        for (let child of node.childNodes) {
            textNodes = textNodes.concat(getTextNodes(child));
        }
    }
    return textNodes;
}