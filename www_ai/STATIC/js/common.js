let vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', vh + 'px');
window.addEventListener('resize', () => {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', vh + 'px');
});

// aria-hidden="true % false"; 요소의 숨김, 표시 여부
// aria-expanded="true % false"; 요소의 확장여부 
function ariaHandler(element, ariaName, value){
	element.setAttribute(`aria-${ariaName}`, value);
}

function ariaToggle(element, ariaName){
	if(element.getAttribute(`aria-${ariaName}`) == 'false'){
		element.setAttribute(`aria-${ariaName}`, true);
	} else {
		element.setAttribute(`aria-${ariaName}`, false);
	}
}

function siblingsToggle(t, className) {
    const children = t.parentElement.children;
    for (let i = 0; i < children.length; i++) {    
        children[i].classList.toggle(className)
    }  
}

function siblingsRemove(target, className){
    const children = target.parentElement.children;
    for (let i = 0; i < children.length; i++) {    
        children[i].classList.remove(className);
    } 
    target.classList.add(className); 
}

