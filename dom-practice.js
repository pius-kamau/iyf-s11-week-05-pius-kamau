
// TASK 9.1: SELECTING ELEMENTS


console.log('=== TASK 9.1: SELECTING ELEMENTS ===');

// Method 1: getElementById - gets ONE element by ID
const header = document.querySelector('h1');
console.log('1. h1 element:', header);

// Method 2: getElementsByClassName - gets MULTIPLE elements by class
const contentElements = document.getElementsByClassName('content');
console.log('2. Elements with class "content":', contentElements);

// Method 3: querySelector - gets the FIRST matching element
const firstNavLink = document.querySelector('.nav-link');
console.log('3. First nav link:', firstNavLink);

// Method 4: querySelectorAll - gets ALL matching elements
const allNavLinks = document.querySelectorAll('.nav-link');
console.log('4. All nav links:', allNavLinks);

// Method 5: getElementsByTagName - gets elements by tag name
const allParagraphs = document.getElementsByTagName('p');
console.log('5. All paragraphs:', allParagraphs);

// Method 6: Getting specific elements
const demoArea = document.getElementById('demo-area');
console.log('6. Demo area:', demoArea);

// Practice: Try these yourself!
console.log('\n--- Practice Selections ---');

// 1. Select the h1
const title = document.querySelector('h1');
console.log('h1:', title);

// 2. Select all elements with class "content"
const contents = document.querySelectorAll('.content');
console.log('.content elements:', contents);

// 3. Select the first nav link
const firstLink = document.querySelector('.nav-link');
console.log('First nav link:', firstLink);

// 4. Select all nav links
const links = document.querySelectorAll('.nav-link');
console.log('All nav links:', links);


// TASK 9.2: TRAVERSING THE DOM


console.log('\n=== TASK 9.2: TRAVERSING THE DOM ===');

// Function to show DOM traversal
function traverseDOM() {
    const parent = document.getElementById('parent-box');
    const child = document.getElementById('child-box');
    const grandchild = document.getElementById('grandchild-box');
    
    console.log('--- DOM Traversal ---');
    
    // Parent relationships
    console.log('Grandchild\'s parent:', grandchild.parentElement);
    console.log('Child\'s parent:', child.parentElement);
    
    // Child relationships
    console.log('Parent\'s children:', parent.children);
    console.log('Parent\'s first child:', parent.firstElementChild);
    console.log('Parent\'s last child:', parent.lastElementChild);
    
    // Sibling relationships
    console.log('Child\'s next sibling:', child.nextElementSibling);
    console.log('Child\'s previous sibling:', child.previousElementSibling);
    
    // Finding descendants
    const allBoxes = parent.querySelectorAll('.box');
    console.log('All boxes inside parent:', allBoxes);
    
    alert('Check the console for traversal results!');
}


// TASK 9.3: MODIFYING CONTENT


console.log('\n=== TASK 9.3: MODIFYING CONTENT ===');

// Function to change text content
function changeText() {
    const textElement = document.getElementById('text-demo');
    
    // Using textContent - safe for text
    textElement.textContent = '✨ New text added!';
    console.log('Text changed to:', textElement.textContent);
}

// Function to change HTML content
function changeHTML() {
    const htmlElement = document.getElementById('html-demo');
    
    // Using innerHTML - can add HTML tags
    htmlElement.innerHTML = '<span style="color: blue;">✨ New <strong>HTML</strong> content!</span>';
    console.log('HTML changed');
}

// Function to change attributes
function changeAttribute() {
    const attrElement = document.getElementById('attribute-demo');
    
    // Get current attribute
    console.log('Current data-info:', attrElement.getAttribute('data-info'));
    
    // Set new attribute
    attrElement.setAttribute('data-info', 'NEW VALUE 456');
    attrElement.setAttribute('data-category', 'practice');
    
    // Show result
    console.log('New data-info:', attrElement.getAttribute('data-info'));
    console.log('New data-category:', attrElement.getAttribute('data-category'));
    
    // Show in the element itself
    attrElement.textContent = `Data: ${attrElement.getAttribute('data-info')} | Category: ${attrElement.getAttribute('data-category')}`;
}

// Function to change styles
function changeStyle() {
    const styleElement = document.getElementById('style-demo');
    
    // Change styles directly
    styleElement.style.backgroundColor = '#4CAF50';
    styleElement.style.color = 'white';
    styleElement.style.padding = '20px';
    styleElement.style.borderRadius = '10px';
    styleElement.textContent = '✨ Styled with JavaScript!';
    
    console.log('Styles applied');
}

// Function to reset everything
function resetModify() {
    const textElement = document.getElementById('text-demo');
    const htmlElement = document.getElementById('html-demo');
    const attrElement = document.getElementById('attribute-demo');
    const styleElement = document.getElementById('style-demo');
    
    // Reset text
    textElement.textContent = 'Original text here';
    
    // Reset HTML
    htmlElement.innerHTML = '<strong>Original HTML</strong> content';
    
    // Reset attribute
    attrElement.setAttribute('data-info', '123');
    attrElement.textContent = 'Data attribute demo';
    
    // Reset style
    styleElement.style.backgroundColor = '';
    styleElement.style.color = '';
    styleElement.style.padding = '';
    styleElement.style.borderRadius = '';
    styleElement.textContent = 'Style me!';
    
    console.log('All content reset');
}


// TASK 9.4: ADDING & REMOVING ELEMENTS


console.log('\n=== TASK 9.4: ADDING & REMOVING ELEMENTS ===');

let elementCounter = 2; // Start from 2 because we have "Element 1"

// Function to add a new element
function addElement() {
    const container = document.getElementById('dynamic-area');
    
    // Create new element
    const newElement = document.createElement('p');
    newElement.textContent = `Element ${elementCounter}`;
    newElement.style.cssText = `
        padding: 8px;
        margin: 5px 0;
        background: #e8f5e9;
        border-radius: 4px;
    `;
    
    // Add to the page
    container.appendChild(newElement);
    elementCounter++;
    
    console.log(`Added Element ${elementCounter - 1}`);
}

// Function to remove the last element
function removeElement() {
    const container = document.getElementById('dynamic-area');
    const children = container.children;
    
    // Don't remove the last element
    if (children.length > 1) {
        container.removeChild(children[children.length - 1]);
        console.log('Removed last element');
    } else {
        alert('Keep at least one element!');
    }
}

// Function to clear all elements
function clearAll() {
    const container = document.getElementById('dynamic-area');
    
    if (confirm('Delete all elements?')) {
        // Method 1: Using innerHTML
        container.innerHTML = '<p>Element 1</p>';
        elementCounter = 2;
        console.log('Cleared all elements');
    }
}

// BONUS: CLONE ELEMENTS


function cloneElement() {
    const cloneArea = document.getElementById('clone-area');
    const original = cloneArea.querySelector('p');
    
    // Clone the element (true = deep clone with all children)
    const clone = original.cloneNode(true);
    
    // Modify the clone
    const currentCount = cloneArea.children.length + 1;
    clone.textContent = `Cloned item ${currentCount}`;
    clone.style.backgroundColor = '#fff3cd';
    
    // Add to the page
    cloneArea.appendChild(clone);
    
    console.log(`Cloned item ${currentCount}`);
}


// INITIAL LOG


console.log('\n DOM Practice loaded!');
console.log(' Try clicking the buttons to see DOM manipulation in action!');
console.log(' Press F12 to open the console and see the results.');