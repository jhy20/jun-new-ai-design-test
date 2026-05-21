let vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', vh + 'px');
window.addEventListener('resize', () => {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', vh + 'px');
});

function ariaHandler(element, ariaName, value){
    element.setAttribute(`aria-${ariaName}`, value);
}

function slideToggle(element, duration = 300) {
    if (window.getComputedStyle(element).display === 'none') {
        slideDown(element, duration);
    } else {
        slideUp(element, duration);
    }
}

function slideUp(element, duration = 300) {
    const style = window.getComputedStyle(element);
    const height = element.offsetHeight + 'px';
    const paddingTop = style.paddingTop;
    const paddingBottom = style.paddingBottom;

    element.style.height = height;
    element.style.paddingTop = paddingTop;
    element.style.paddingBottom = paddingBottom;
    element.style.overflow = 'hidden';
    element.offsetHeight; // 강제 리플로우

    element.style.transition = `height ${duration}ms ease, padding ${duration}ms ease`;
    element.style.height = '0px';
    element.style.paddingTop = '0px';
    element.style.paddingBottom = '0px';

    const onTransitionEnd = (e) => {
        if (e.propertyName === 'height') {
            element.style.display = 'none';
            _cleanStyles(element);
            element.removeEventListener('transitionend', onTransitionEnd);
        }
    };
    element.addEventListener('transitionend', onTransitionEnd);
}

function slideDown(element, duration = 300) {
    element.style.removeProperty('display');
    let display = window.getComputedStyle(element).display;
    if (display === 'none') display = 'block';
    element.style.display = display;

    const style = window.getComputedStyle(element);
    const height = element.scrollHeight + 'px';
    const paddingTop = style.paddingTop;
    const paddingBottom = style.paddingBottom;

    element.style.height = '0px';
    element.style.paddingTop = '0px';
    element.style.paddingBottom = '0px';
    element.style.overflow = 'hidden';
    element.offsetHeight; // 강제 리플로우

    element.style.transition = `height ${duration}ms ease, padding ${duration}ms ease`;
    element.style.height = height;
    element.style.paddingTop = paddingTop;
    element.style.paddingBottom = paddingBottom;

    const onTransitionEnd = (e) => {
        if (e.propertyName === 'height') {
            _cleanStyles(element);
            element.removeEventListener('transitionend', onTransitionEnd);
        }
    };
    element.addEventListener('transitionend', onTransitionEnd);
}

function _cleanStyles(el) {
    el.style.removeProperty('height');
    el.style.removeProperty('padding-top');
    el.style.removeProperty('padding-bottom');
    el.style.removeProperty('overflow');
    el.style.removeProperty('transition');
}

// counter
function NumberCount(callback){
    var _this = this;
    this.counter = 0;
    this.callback = callback;
    this.els = {
        decrement: document.querySelector('.ctrl_button_decrement'),
        counter: {
            input: document.querySelector('.ctrl_counter_input')
        },
        increment: document.querySelector('.ctrl_button_increment')
    };

    this.decrement = () => {
        var counter = _this.getCounter();
        var nextCounter = (_this.counter > 0) ? --counter: counter;
        _this.setCounter(nextCounter);
    };

    this.increment = () =>  {
        var counter = _this.getCounter();
        var nextCounter = (counter < 9999999999) ? ++counter: counter;
        _this.setCounter(nextCounter);
    };

    this.getCounter = () => {
        return _this.counter;
    };

    this.setCounter = (nextCounter) => {
        _this.counter = nextCounter;
    };

    this.rander = () => {
        if(_this.counter > 0){
            _this.els.counter.input.value = _this.getCounter();
        } else {
            _this.els.counter.input.value = '';
        }
    };

    this.isNumber = (value) => {
        return /^-?\d*\.?\d+$/.test(value);
    }

    this.ready = () => {
        _this.els.decrement.addEventListener('click',
        function(e) {
            _this.decrement();
            _this.rander();     
            _this.callback(e, _this);                             
        });

        _this.els.increment.addEventListener('click',
        function(e) {
            _this.increment();
            _this.rander();
            _this.callback(e, _this); 
        });

        _this.els.counter.input.addEventListener('input',
        function(e) {
            var parseValue = parseInt(e.target.value);
            if (_this.isNumber(parseValue)) {
                _this.setCounter(parseValue);
                _this.rander();
            } else {
                _this.setCounter(0);
                _this.rander();
            }
            _this.callback(e, _this); 
        });
    };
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
    target.classList.remove('field_error');
    target.classList.add('field_success');
    target.querySelector('input').blur();
}
// 검증실패 
function vertifyfailed(target){
    target.classList.remove('field_success');
    target.classList.add('field_error');
}

const fieldMessage = (target, msg, boolean = true) => {
    const field_row = target.closest('.field_row');
    let field = target.parentElement;
    let field_error_msg = field_row.querySelector('.field_error_msg');
    let field_error_msg_text;

    if (boolean) {
        // 오류 해제
        field.classList.remove('field_error');
        if (field_error_msg) field_error_msg.remove();
        return;
    }

    // 오류 표시
    field.classList.add('field_error');

    // field_error_msg 없으면 새로 생성
    if (!field_error_msg) {
        field_error_msg = document.createElement('div');
        field_error_msg_text = document.createElement('p');
        field_error_msg.className = 'field_error_msg';
        field_error_msg.appendChild(field_error_msg_text);
        field_row.appendChild(field_error_msg);
    }

    // 메시지 설정
    field_error_msg_text = field_error_msg.querySelector('p');
    field_error_msg_text.textContent = msg;
};

// password 유효성 체크 
const checkPasswordValidity = (value) => {
    const hasLetter = /[a-zA-Z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSpecial = /[\W_]/.test(value);
    const typeCount = [hasLetter, hasNumber, hasSpecial].filter(Boolean).length;

    if (value.length < 8) return { valid: false, msg: '* 8자리 이상 입력해야 합니다.' };
    if (typeCount < 2) return { valid: false, msg: '* 8자 이상, 영문·숫자·특수문자 중 2가지 이상 포함해야 합니다.' };

    return { valid: true, msg: '' };
};

// valid check  - element name, value,
const _valid = (name, value, value2) => {
    if(name == "password"){ 
        let input = document.querySelector(`input[name="password"]`);
        let input2 = document.querySelector(`input[name="password_re"]`);
        const check = checkPasswordValidity(value);
        if (!check.valid) {
            return fieldMessage(input, '* 8자리 이상 입력해주세요. or 영문, 숫자, 특수문자 중 최소 2가지 이상 조합해야 합니다.', false);
        } else {
            fieldMessage(input, '', true);
        }

        // 재입력 일치 여부도 다시 검사 (비밀번호가 바뀌면 재입력 일치 여부가 달라질 수 있음)
        if (input2.value.length > 0) {
            if (input.value !== input2.value) {
                return fieldMessage(input2, '* 비밀번호가 일치하지 않습니다.', false);
            } else {
                fieldMessage(input2, '', true);
                vertifySuccess(input.parentElement);
                vertifySuccess(input2.parentElement);
            }
        } else {
            fieldMessage(input2, '', true);
        }

    } else if(name == "password_re"){ 
        let input = document.querySelector(`input[name="password"]`);
        let input2 = document.querySelector(`input[name="password_re"]`);
        const pass = input.value;
        const passRe = input2.value;

        // 재입력란이 비어있으면 비활성 상태 유지 (원하면 메시지 숨김)
        if (passRe.length === 0) {
            fieldMessage(passwordRe, '', true); // 메시지 제거
            passwordReValid = false;
            updateSubmitState();
            return;
        }


        // 비밀번호가 먼저 유효해야 비교 의미가 있음.
        if (pass !== passRe) {
            return fieldMessage(input2, '* 비밀번호가 일치하지 않습니다.', false);
        } else {
            fieldMessage(input2, '', true);

            const check = checkPasswordValidity(pass);
            if (!check.valid) {
                return fieldMessage(input, '* 8자리 이상 입력해주세요. or 영문, 숫자, 특수문자 중 최소 2가지 이상 조합해야 합니다.', false);
            } else {
                fieldMessage(input2, '', true);
                vertifySuccess(input.parentElement);
                vertifySuccess(input2.parentElement);
            }
        }

    } else if(name == "email"){ 
        // 사용중인 이메일 = value2
        regex = new RegExp('[a-z0-9]+@[a-z]+\.[a-z]{2,3}\.[a-z]{2,3}');
        if(value == value2){
            return fieldMessage(document.querySelector(`[name=${name}]`), "* 이미 사용 중인 아이디입니다.", false);
        } else if (!regex.test(value)){
            return fieldMessage(document.querySelector(`[name=${name}]`), "* 이메일 형식이 올바르지 않습니다.", false);
        } else {
            return fieldMessage(document.querySelector(`[name=${name}]`), "");
        }
    } else if(name == "nickName"){ 
        // 사용중인 닉네임 = value2
        if(value == value2 || value == ""){
            return fieldMessage(document.querySelector(`[name=${name}]`), "* 이미 사용 중인 닉네임입니다.", false);
        } else {
            return fieldMessage(document.querySelector(`[name=${name}]`), "");
        }
    } else if(name == "validCode"){ 
        // 사용중인 닉네임 = value2
        if(value != value2 || value == ""){
            console.log(value, value2);
            return fieldMessage(document.querySelector(`[name=${name}]`), "* 인증번호가 일치하지 않습니다.", false);
        } else {
            return fieldMessage(document.querySelector(`[name=${name}]`), "");
        }
    }  else if(name == "file"){ 
        // 사용중인 닉네임 = value2
        if(value == value2 || value == ""){
            return fieldMessage(document.querySelector(`[name=${name}]`), "* 파일 형식이 올바르지 않습니다.  or  * 파일 크기가 제한을 초과했습니다.", false);
        } else {
            return fieldMessage(document.querySelector(`[name=${name}]`), "");
        }
    } else if(name == "BusinessNum"){ 
        // 사용중인 닉네임 = value2
        if(value == ""){
            return fieldMessage(document.querySelector(`[name=${name}]`), "* 사업자등록번호 형식이 올바르지 않습니다.", false);
        } else {
            return fieldMessage(document.querySelector(`[name=${name}]`), "");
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

//  header 
document.addEventListener('DOMContentLoaded', function() {
    const profile = document.getElementById('profile_widget');
    if(profile){
        profile.addEventListener('click', function() {
            window.open('#', '_blank');
        });

        // 프로필 이름 
        let tooltip_name = document.querySelectorAll('.profile_name[data-tooltip-content]');
        if(tooltip_name){
            for(target of tooltip_name){
                let content = target.dataset.tooltipContent;
                tippy(target, {
                    theme: "text2",
                    allowHTML: true, // html 마크업 여부
                    placement: 'bottom-start', // 표시 위치
                    followCursor: false, // 마우스 커서 팔로우
                    arrow: false, // 화살표 표시 
                    content: content,
                    // trigger: 'click', // 토글 표시
                });
            }
        }
    } else { console.log('not found profile') }
});