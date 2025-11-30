// Get references to the necessary DOM elements
const noteTextarea = document.getElementById("noteTextarea");
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");
const messageArea = document.getElementById("messageArea");

// Define the key used to store notes in localStorage
const STORAGE_KEY = "userNotes";

/**
 * Helper function to display a temporary message to the user.
 * @param {string} text The message to display.
 * @param {string} type 'success' or 'error' to change styling (optional).
 */
function displayMessage(text, type = 'info') {
    messageArea.textContent = text;
    // Simple styling based on type
    if (type === 'success') {
        messageArea.style.backgroundColor = '#d4edda';
        messageArea.style.color = '#155724';
    } else if (type === 'error') {
        messageArea.style.backgroundColor = '#f8d7da';
        messageArea.style.color = '#721c24';
    } else {
        messageArea.style.backgroundColor = 'transparent';
        messageArea.style.color = '#333';
    }
    
    // Clear the message after 3 seconds
    setTimeout(() => {
        messageArea.textContent = "";
        messageArea.style.backgroundColor = 'transparent';
    }, 3000);
}

/**
 * Saves the current content of the textarea to localStorage.
 */
function saveNotes() {
    const notes = noteTextarea.value.trim();

    // Key Requirement: Use proper validation to ensure no empty notes are saved.
    if (notes === "") {
        displayMessage("Cannot save empty notes. Please write something.", 'error');
        return;
    }

    // Use localStorage.setItem() to save the string data
    localStorage.setItem(STORAGE_KEY, notes);
    displayMessage("Notes saved successfully!", 'success');
}

/**
 * Retrieves the saved notes from localStorage and displays them in the textarea.
 */
function loadNotes() {
    // Use localStorage.getItem() to retrieve the string data
    const savedNotes = localStorage.getItem(STORAGE_KEY);

    if (savedNotes !== null) {
        // If notes exist, update the textarea value
        noteTextarea.value = savedNotes;
        displayMessage("Notes loaded from local storage.", 'success');
    } else {
        // If no notes are found
        noteTextarea.value = ""; // Ensure the textarea is cleared if the key exists but is null/empty
        displayMessage("No saved notes found in local storage.", 'info');
    }
}

/**
 * Clears the notes from localStorage and the textarea.
 */
function clearNotes() {
    // Use localStorage.removeItem() to delete the saved data
    localStorage.removeItem(STORAGE_KEY);
    
    // Clear the textarea for immediate visual feedback
    noteTextarea.value = ""; 

    displayMessage("Notes cleared from local storage.", 'error');
}


// --- Event Listeners ---
saveBtn.addEventListener("click", saveNotes);
loadBtn.addEventListener("click", loadNotes);
clearBtn.addEventListener("click", clearNotes);


// --- Initial Page Load Check ---
// Key Requirement: On page load, automatically check localStorage for saved notes.
document.addEventListener("DOMContentLoaded", () => {
    // Attempt to load the notes when the page first loads
    const savedNotes = localStorage.getItem(STORAGE_KEY);
    if (savedNotes) {
        noteTextarea.value = savedNotes;
        console.log("Notes automatically loaded on page startup.");
    }
});
