// selector custom
let ToastMessage = function(target, timer = 3000){ // 3sec 
	const _this = this;
	this.els = {
	    target: document.querySelector(target),
	};
	this.timer = timer; // timer
	this.toast_arr = []; // stack
	this.timout_arr = []; // timeout 

	this.toastAdd = function(message, type){
		let toast;
		toast = _this.create(message, type);
		_this.toast_arr.push(toast);
		_this.els.target.append(toast);
		_this.timeOut(toast);

		_this.animate(10, function(){		
			toast.classList.add('show');
		});
	}	

	this.toastRemove = function(e){
		let toast, index;
		toast = e.currentTarget;
		index = parseInt(toast.dataset.index);

		// remove 
		toast.classList.remove('show');
		_this.animate(500, function(){
			toast.remove();
			clearTimeout(_this.timout_arr[index]);
		});
	}
	
	this.create = function(message, type = 'defualt'){
		if(!this.els.target) return;
		var toastBar, toastIcon, toastMessage, btn;

		// select
		toastBar = document.createElement('div');
		toastIcon = document.createElement('div');
		toastMessage = document.createElement('div');
		btn  = document.createElement('div');

		// class
		toastBar.className = `toast-bar ${type}`;
		toastBar.dataset.index =  _this.toast_arr.length;
		toastIcon.className = `icon icon-toast-${type}`;
		toastMessage.className = 'toast-message';
		btn.className = 'close';

		// message
		toastMessage.innerText = message;	

		// append
		if(type == 'defualt'){
			toastBar.append(toastMessage, btn);
		} else {
			toastBar.append(toastIcon, toastMessage, btn);
		}
		_this.EventListener(toastBar, 'click', _this.toastRemove);
		return toastBar;
	}

	this.EventListener = function(traget, eventName, handler){
		traget.addEventListener(eventName, handler);
	}

	this.animate = function(timer, callback){
		setTimeout(function(){
		   callback();
	    }, timer);
	}

	this.timeOut = function(toast){
		index = parseInt(toast.dataset.index);
		_this.timout_arr[index] = setTimeout(function(){
		   	toast.classList.remove('show');
			_this.animate(300, function(){
				toast.remove();
			});
	    }, _this.timer - 300); //1초마다 
	}

	this.init = function(){
		_this.els.target.innerHTML = '';
	}

	this.ready = function() {
	    _this.init();
	};
	this.ready();
}

