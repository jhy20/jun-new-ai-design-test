let vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', vh + 'px');
window.addEventListener('resize', () => {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', vh + 'px');
});


class chatbotJS {
	constructor(){
		this.container = document.querySelector('.chat__bot__container');
		this.pop = document.querySelector('.chat__bot__pop');
		this.tools = {
			menu: this.container.querySelector('.chat__mobile__menu'),
			minimum : this.container.querySelector('#chatbot__minimum'),
			screen : this.container.querySelector('#chatbot__screen'),
			close : this.container.querySelector('#chatbot__close'),
		}
	}
	close(){
		this.container.classList.remove('open');
	}
	open(){
		this.container.classList.add('open');
	}
	minimum(){
		this.container.classList.remove('open');
	}
	menuOpen(){
		this.pop.classList.add('open');
	}
	menuClose(){
		this.pop.classList.remove('open');
	}
}

function dialogOpen(dialog){
	dialog.classList.add('open');
}
function dialogClose(dialog){
	dialog.classList.remove('open');
}

document.addEventListener("DOMContentLoaded", function(){

	let chatBot = new chatbotJS();
	window.addEventListener('click', function(e) {
	    if(!e.target.closest('.chat__bot__pop') && !e.target.contains(chatBot.tools.menu) || e.target.closest('.chat__pop__close')){
	        chatBot.menuClose();
	    }
	});
	chatBot.tools.menu.addEventListener('click', function(){
		chatBot.menuOpen();
	})
	chatBot.tools.close.addEventListener('click', function(){
		chatBot.close();
	})
	chatBot.tools.minimum.addEventListener('click', function(){
		chatBot.close();
	})

	let chat_dialog = document.querySelectorAll('.chat__dialog');
	chat_dialog.forEach( function(el){
		el.querySelector('.chat_dialog_cancel').addEventListener('click', function(){
			dialogClose(el);
		});

		el.querySelector('.chat_dialog_submit').addEventListener('click', function(){
			dialogClose(el);
		});

		el.querySelector('.chat__dialog_dim').addEventListener('click', function(){
			dialogClose(el);
		});

		el.querySelector('.chat__dialog_close').addEventListener('click', function(){
			dialogClose(el);
		});
	})
});


