// Caesar shift implementation using integer `shift` (may be negative).
// Uses ASCII ranges: A-Z (65-90), a-z (97-122). Non-letters are unchanged.
function caesarShift(text, shift) {
    // normalize shift to integer within 0..25 while preserving negatives via modulo
    const s = ((parseInt(shift, 10) || 0) % 26 + 26) % 26;
    let result = "";
    for (let i = 0; i < text.length; i++) {
        const ch = text.charCodeAt(i);
        // uppercase A-Z
        if (ch >= 65 && ch <= 90) {
            const base = 65;
            const code = ch - base;
            const shifted = (code + s) % 26;
            result += String.fromCharCode(shifted + base);
        }
        // lowercase a-z
        else if (ch >= 97 && ch <= 122) {
            const base = 97;
            const code = ch - base;
            const shifted = (code + s) % 26;
            result += String.fromCharCode(shifted + base);
        } else {
            // non-letter characters unchanged
            result += String.fromCharCode(ch);
        }
    }
    return result;
}

document.addEventListener('DOMContentLoaded', () => {
    const encBtn = document.getElementById('encryptBtn');
    const decBtn = document.getElementById('decryptBtn');
    const textEl = document.getElementById('text');
    const shiftEl = document.getElementById('shift');
    const outEl = document.getElementById('output');

    // keep a record of the last plaintext/ciphertext so Decrypt can restore when
    // the user didn't paste the ciphertext back into the input (we still don't
    // modify input.value)
    let lastPlaintext = null;
    let lastCiphertext = null;
    let lastShift = null;

    function showOutput(value) {
        if (outEl) outEl.innerText = value;
    }

    function handleEncrypt() {
        const text = textEl.value;
        const shiftVal = shiftEl ? shiftEl.value : '';
        if (!text) { alert('Please enter text to encrypt.'); return; }
        if (shiftVal === '') { alert('Please enter a numeric shift value (e.g. 3).'); return; }
        const shifted = caesarShift(text, shiftVal);
        if (shifted === null) { alert('Invalid shift value.'); return; }
        // show encrypted result only in the output area; do NOT modify the input value
        showOutput(shifted);
        // remember last plaintext/ciphertext and shift for convenient decrypt
        lastPlaintext = text;
        lastCiphertext = shifted;
        lastShift = parseInt(shiftVal, 10);
    }

    function handleDecrypt() {
        const text = textEl.value;
        const shiftVal = shiftEl ? shiftEl.value : '';
        if (!text) { alert('Please enter text to decrypt.'); return; }
        if (shiftVal === '') { alert('Please enter a numeric shift value (e.g. 3).'); return; }
        // decrypt by applying negative shift
        const s = parseInt(shiftVal, 10);
        if (Number.isNaN(s)) { alert('Invalid shift value.'); return; }
        // decide source: if input still equals last plaintext and shift matches,
        // use the recorded ciphertext so Decrypt can restore original even when
        // the user didn't paste ciphertext into the input. Otherwise decrypt
        // whatever is currently in the input.
        let source = text;
        if (lastPlaintext !== null && lastCiphertext !== null && lastShift === s && text === lastPlaintext) {
            source = lastCiphertext;
        }
        // decrypt by applying negative shift
        const shifted = caesarShift(source, -s);
        if (shifted === null) { alert('Invalid shift value.'); return; }
        // show decrypted result only in the output area; do NOT modify the input value
        showOutput(shifted);
    }

    if (encBtn) encBtn.addEventListener('click', handleEncrypt);
    if (decBtn) decBtn.addEventListener('click', handleDecrypt);

    // Clear handler
    function clearFields() {
        if (textEl) textEl.value = '';
        if (outEl) outEl.innerText = '';
        if (shiftEl) shiftEl.value = '3'; // reset to default
        if (textEl) textEl.focus();
    }

    const clearBtn = document.getElementById('clearBtn');
    if (clearBtn) clearBtn.addEventListener('click', clearFields);

    // allow Enter on shift input to encrypt
    if (shiftEl) {
        shiftEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleEncrypt();
            }
        });
    }
});
