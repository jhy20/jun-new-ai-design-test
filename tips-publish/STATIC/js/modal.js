class ModalDialog {
    constructor() {
        this.timer = 300;
        this.modalHistory = [];
        this._clickHandler = null;
        this._closeBtnHandlers = new Map(); // 각 닫기 버튼별 handler 저장
    }

    confirm(id, callback) {
        if (typeof callback !== 'function') {
            console.log("callback is null or not function.");
            return;
        }

        const modalSubmit = document.querySelector(`${id} .modal-button-submit`);
        if (!modalSubmit) {
            console.log("not property is " + id);
            return;
        }

        modalSubmit.removeEventListener("click", this._clickHandler);
        this._clickHandler = () => {
            this.close(modalSubmit);
            this.modalHistory = [];
            callback(true);
        };
        modalSubmit.addEventListener("click", this._clickHandler);

        this.open(id);
    }

    open(targetSelector) {
        const modalContent = document.querySelector(targetSelector);
        const modal = modalContent.closest('.modal-dialog');
        const dimLayer = modal.querySelector('.dim');

        let timer = this.modalHistory.length === 0 ? this.timer : 0;

        document.body.style.overflow = 'hidden';
        this._fadeIn(modal, timer);
        this._fadeIn(dimLayer, timer);
        this._fadeIn(modalContent, timer);

        // 닫기 버튼 여러 개 처리
        const closeButtons = modal.querySelectorAll('.modal-button-cancel');
        closeButtons.forEach((btn) => {
            const handler = () => this.close(btn);
            btn.removeEventListener('click', handler); // 중복 방지
            btn.addEventListener('click', handler);
            this._closeBtnHandlers.set(btn, handler);
        });
    }

    close(targetElement, destroy = true) {
        const modal = targetElement.closest('.modal-dialog');
        const modalContent = modal.querySelector('.modal-content');
        const dimLayer = modal.querySelector('.dim');

        if (destroy) {
            this.removeHistory(this.modalHistory.length - 1);
        }

        let timer = this.modalHistory.length === 0 ? this.timer : 0;
        if (this.modalHistory.length === 0) {
            document.body.style.overflow = 'auto';
        }

        this._fadeOut(modal, timer);
        this._fadeOut(dimLayer, timer);
        this._fadeOut(modalContent, timer);

        // 닫기 버튼 이벤트 제거
        const closeButtons = modal.querySelectorAll('.close-btn');
        closeButtons.forEach((btn) => {
            const handler = this._closeBtnHandlers.get(btn);
            if (handler) {
                btn.removeEventListener('click', handler);
                this._closeBtnHandlers.delete(btn);
            }
        });
    }

    prevHistory(index) {
        const item = this.modalHistory[index];
        if (item) {
            this.confirm(item.id, item.callback);
        }
    }

    addHistory(id, callback) {
        this.modalHistory.push({ id, callback });
    }

    removeHistory(index) {
        this.modalHistory.splice(index, 1);
    }

    _fadeIn(element, duration) {
        if (!element) return;
        element.style.opacity = 0;
        element.style.display = 'flex';
        element.style.transition = `opacity ${duration}ms`;
        requestAnimationFrame(() => {
            element.style.opacity = 1;
        });
    }

    _fadeOut(element, duration) {
        if (!element) return;
        element.style.transition = `opacity ${duration}ms`;
        element.style.opacity = 0;
        setTimeout(() => {
            element.style.display = 'none';
        }, duration);
    }
}
const modal = new ModalDialog();



// modal.confirm('#myModal', function(result) {
//     if (result) {
//         console.log("Confirmed!");
//     }
// });