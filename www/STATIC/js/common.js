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
        children[i].classList.remove('active');
    } 
    target.classList.add(className); 
}

function slideUp(element, duration = 300) {
    element.style.height = element.offsetHeight + 'px';
    element.offsetHeight; // Repaint 강제
    element.style.transitionProperty = 'height, margin, padding';
    element.style.transitionDuration = duration + 'ms';
    element.style.overflow = 'hidden';
    element.style.height = 0;
    element.style.paddingTop = 0;
    element.style.paddingBottom = 0;
    element.style.marginTop = 0;
    element.style.marginBottom = 0;

    window.setTimeout(() => {
        element.style.display = 'none';
        element.style.removeProperty('height');
        element.style.removeProperty('padding-top');
        element.style.removeProperty('padding-bottom');
        element.style.removeProperty('margin-top');
        element.style.removeProperty('margin-bottom');
        element.style.removeProperty('overflow');
        element.style.removeProperty('transition-duration');
        element.style.removeProperty('transition-property');
    }, duration);
}

function slideDown(element, duration = 300) {
    element.style.removeProperty('display');
    let display = window.getComputedStyle(element).display;
    if (display === 'none') display = 'block';
    element.style.display = display;

    const height = element.offsetHeight;
    element.style.overflow = 'hidden';
    element.style.height = 0;
    element.style.paddingTop = 0;
    element.style.paddingBottom = 0;
    element.style.marginTop = 0;
    element.style.marginBottom = 0;
    element.offsetHeight; // Repaint 강제

    element.style.transitionProperty = 'height, margin, padding';
    element.style.transitionDuration = duration + 'ms';
    element.style.height = height + 'px';
    element.style.removeProperty('padding-top');
    element.style.removeProperty('padding-bottom');
    element.style.removeProperty('margin-top');
    element.style.removeProperty('margin-bottom');

    window.setTimeout(() => {
        element.style.removeProperty('height');
        element.style.removeProperty('overflow');
        element.style.removeProperty('transition-duration');
        element.style.removeProperty('transition-property');
    }, duration);
}

function slideToggle(element, duration = 300) {
    if (window.getComputedStyle(element).display === 'none') {
        return slideDown(element, duration);
    } else {
        return slideUp(element, duration);
    }
}

// dropdown selector 
const dropSelector = function(target, option){
    let _this = this;
    this.els = {
        target: document.querySelector(target),
        select : document.querySelector(`${target} .drop-select-head`),
    };
    if (option && option.on) {
        this.option = option;
        Object.keys(_this.option.on).forEach(eventName => {
            _this[eventName] = _this.option.on[eventName];
        });

        if(_this.option.appearance){
            this.appearance = _this.option.appearance;
        }
    }
    this.selected = null;
    this.open = function(){
        _this.els.target.classList.toggle('on');
    }
    this.close = function(){
        _this.els.target.classList.remove('on');
    }

    this.select = function(el, index){
        for (const options of _this.els.option) {
            options.classList.remove('selected');
        }
        if(el.dataset.option){
            _this.selected = el.dataset.option;
        }
        el.classList.add('selected');
        this.onChange(this);
    }
    this.init = function(){
        // appearance
        if(_this.appearance){
            _this.els.target.classList.add('appearance-select');
        }

        // option callback
        if (_this.option && _this.option.on) {
            Object.keys(_this.option.on).forEach(eventName => {
                _this[eventName] = _this.option.on[eventName];
            });
        }
        _this.els.option = _this.els.target.querySelectorAll('.option');
    }
    this.ready = function() {
        _this.init();
        window.addEventListener('click', function(e) {
            if(!e.target.closest(target)){
                _this.close();
            }
            //...
        });

        _this.els.target.addEventListener('click', function(e) {
            e.preventDefault();
            _this.open();
        });

        _this.els.option.forEach((el, index) => {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                if(!el.classList.contains('disabled')){
                    _this.select(el, index);
                }
                //...
            });
        });
    };
    this.ready();
}




// validation script 
// 인증 타이머 
let timerInter;
function validTimer(btn, target, time, callback){
	// verify object
	let vertifyField, vertifyTimer, vertifyBtn, min, sec;
	vertifyField = target.querySelector('.field_input');
	vertifyTimer = target.querySelector('.field_timer');
	vertifyBtn = btn;
	
	if(timerInter){
		clearInterval(timerInter);
	}

	min = Math.floor(time / 60);
  	sec = String(time % 60).padStart(2, "0");
  	vertifyTimer.innerText = '0'+min + ':'+ sec;
  	vertifyField.value = '';
	timerInter = setInterval(function(){
        if (time > 0) {
	      time = time - 1;
	      min = Math.floor(time / 60);
	      sec = String(time % 60).padStart(2, "0");
	      vertifyTimer.innerText = '0'+min + ':'+ sec;
	      // time = time - 1
	    } else {
			vertifyField.classList.remove('error');
			vertifyField.value = '';
			vertifyBtn.innerText = '재요청';
	    	if(callback == null || typeof callback != 'function'){
	    		console.log("callback is null or not function.");
	    	} else {
	    	 	callback();
	    	}
	    	clearInterval(timerInter);
	    }
   
    },1000); //1초마다 

    return timerInter;
}

// 검증완료 
function vertifySuccess(target){
	// console.log(vertifyBtn.closest('.field_input'));
	target.classList.remove('failed');
	target.classList.add('success');
}
// 검증실패 
function vertifyfailed(target){
	target.classList.remove('success');
	target.classList.add('failed');
}

// valid check  - element name, value,
const _valid = (name, value, value2) => {
    if(name == "password"){ 
     	if(value == "" || value.length < 8 || value.length > 16){
     		return setAlertMsg(name, "* 영문, 숫자, 특수문자 중 최소 2가지 이상 조합해야 합니다.");
     	} else {
     		return setAlertMsg(name, "");
     	}
    } else if(name == "password_re"){ 
     	if(value != value2 || value == ""){
     		let input = document.querySelector(`input[name="password_re"]`);
            let input2 = document.querySelector(`input[name="password"]`);
     		vertifyfailed(input.closest('.field_input'))
            input2.closest('.field_input').classList.remove('success');
     		return setAlertMsg(name, "* 비밀번호가 일치하지 않습니다.");
     	} else {
     		let input = document.querySelector(`input[name="password_re"]`);
     		let input2 = document.querySelector(`input[name="password"]`);
     		vertifySuccess(input.closest('.field_input'))
     		vertifySuccess(input2.closest('.field_input'))
     		return setAlertMsg(name, "");
     	}
    } else if(name == "email"){ 
     	// 사용중인 이메일 = value2
     	regex = new RegExp('[a-z0-9]+@[a-z]+\.[a-z]{2,3}\.[a-z]{2,3}');
     	if(value == value2){
     		return setAlertMsg(name, "* 이미 사용 중인 아이디입니다.");
     	} else if (!regex.test(value)){
     		return setAlertMsg(name, "* 이메일 형식이 올바르지 않습니다.");
     	} else {
     		return setAlertMsg(name, "");
     	}
    } else if(name == "nickName"){ 
     	// 사용중인 닉네임 = value2
     	if(value == value2 || value == ""){
     		return setAlertMsg(name, "* 이미 사용 중인 닉네임입니다.");
     	} else {
     		return setAlertMsg(name, "");
     	}
    } else if(name == "validCode"){ 
     	// 사용중인 닉네임 = value2
     	if(value != value2 || value == ""){
            console.log(value, value2);
     		return setAlertMsg(name, "* 인증번호가 일치하지 않습니다.");
     	} else {
     		return setAlertMsg(name, "");
     	}
    }  else if(name == "file"){ 
     	// 사용중인 닉네임 = value2
     	if(value == value2 || value == ""){
     		return setAlertMsg(name, "* 파일 형식이 올바르지 않습니다.  or  * 파일 크기가 제한을 초과했습니다.");
     	} else {
     		return setAlertMsg(name, "");
     	}
    } else if(name == "BusinessNum"){ 
        // 사용중인 닉네임 = value2
        if(value == ""){
            return setAlertMsg(name, "* 사업자등록번호 형식이 올바르지 않습니다.");
        } else {
            return setAlertMsg(name, "");
        }
    } 
}


// submit valid check
let submitCheck = true;
function validCheck(target){
	let param, name, value, value2;
	submitCheck = true;
	params = target.querySelectorAll('input[required]');
	params.forEach((el, index) => {
		name = el.getAttribute('name');
		value = el.value;
		if(name === 'password_re'){
			value2 = document.querySelector('input[name=password]').value;
		} 						
		submitCheck = _valid(name, value, value2);
	});
	return submitCheck;
}


// 유효성 검사 메세지
const setAlertMsg = (name, message) => {
    let input_El = document.querySelector(`[name="${name}"]`);
    console.log(input_El);
	let parent = input_El.closest('.field_area');
    let field = input_El.closest('.field_input');
    let msg_El = parent.querySelector(".invalid_feedback");

	msg_El.innerHTML = message;
    if(message){
        field.classList.add('failed');
        return false;
    } else {
        field.classList.remove('failed');
        return true;
    }
}



