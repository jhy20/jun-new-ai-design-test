class ModalDialog {
    constructor(target = '.modal-dialog') {
        this.timer = 300;
        this.modalHistory = [];
        this._clickHandler = null;
        this._lastSubmitEl = null; // 이전 submit 엘리먼트 추적
        this._closeBtnHandlers = new Map(); // 엘리먼트 -> handler
        this.modalEl = target;
    }

    confirm(id, callback, onBackgroundClose = null, onclose = null) {
        if (typeof callback !== 'function') {
            console.log("callback is null or not function.");
            return;
        }


        // 이전에 등록된 submit 핸들러가 있다면 해당 엘리먼트에서 제거
        if (this._lastSubmitEl && this._clickHandler) {
            this._lastSubmitEl.removeEventListener("click", this._clickHandler);
        }

        this._clickHandler = (e) => {
            e.stopPropagation();
            this.close(modalSubmit);
            this.modalHistory = [];
            setTimeout(() => {
                callback(true);
            }, this.timer);
        };

        const modalSubmit = document.querySelector(`${id} .modal-button-submit`);
        if(modalSubmit) {
            modalSubmit.addEventListener("click", this._clickHandler);
            this._lastSubmitEl = modalSubmit;
        }

        this.open(id, onBackgroundClose, onclose);
    }

    open(targetSelector, onBackgroundClose = null, onclose = null) {
        const modalContent = document.querySelector(targetSelector);
        if (!modalContent) {
            console.warn('open: target not found ->', targetSelector);
            return;
        }
        const modal = modalContent.closest(this.modalEl);
        if (!modal) {
            console.warn('open: modal-dialog not found for target ->', targetSelector);
            return;
        }
        const dimLayer = modal.querySelector('.dim');

        // 닫기(다른 모달 닫기)하지만 현재 모달은 제외
        this.closeAll(modalContent);

        let timer = this.modalHistory.length === 0 ? this.timer : 0;

        document.body.style.overflow = 'hidden';
        this._fadeIn(modal, timer);
        if (dimLayer) this._fadeIn(dimLayer, timer);
        this._fadeIn(modalContent, timer);

        // 닫기 버튼 여러 개 처리 (기존 핸들러 제거 후 등록)
        const closeButtons = modal.querySelectorAll('.modal-button-cancel');
        closeButtons.forEach((btn) => {
            // 이전에 등록된 핸들러가 있으면 제거
            const prev = this._closeBtnHandlers.get(btn);
            if (prev) btn.removeEventListener('click', prev);

            const handler = (e) => {
                e.stopPropagation();
                this.close(btn);

                if (typeof onclose !== 'function') {
                    console.log("callback is null or not function.");
                    return;
                }

                setTimeout(() => {
                    onclose(true);
                }, this.timer);
            };

            btn.addEventListener('click', handler);
            this._closeBtnHandlers.set(btn, handler);
        });

        // 배경(dim) 닫기 처리
        if (dimLayer) {
            const prevDimHandler = this._closeBtnHandlers.get(dimLayer);
            if (prevDimHandler) dimLayer.removeEventListener('click', prevDimHandler);

            const handler = (e) => {
                e.stopPropagation();
                this.closeAll(); // 모든 모달 닫기
                if (typeof onBackgroundClose !== 'function') {
                    console.log("callback is null or not function.");
                    return;
                }
                setTimeout(() => {
                    onBackgroundClose(true);
                }, this.timer);
            };
            dimLayer.addEventListener('click', handler);
            this._closeBtnHandlers.set(dimLayer, handler);
        }
    }

    closeAll(excludeModal = null, destroy = true) {
        const modals = document.querySelector(this.modalEl); // 전체 모달 기준
        const modalContent = modals.querySelectorAll('.modal-content');

        modalContent.forEach(modal => {
            if (excludeModal && modal.contains(excludeModal)) return; // 제외

            const dim = modal.querySelector('.dim');
            this._fadeOut(modal, 0);
            this._fadeOut(dim, 0);
        });

        if (destroy) {
            this.modalHistory = excludeModal
                ? this.modalHistory.filter(m => document.querySelector(m.id)?.closest('.modal-content') === excludeModal)
                : [];
        }
        if (!excludeModal) {
            this._fadeOut(modals, 300);
        }
    }

    close(targetElement, destroy = true) {
        const modal = targetElement.closest(this.modalEl);
        const modalContent = targetElement.closest('.modal-content');
        const dimLayer = modal ? modal.querySelector('.dim') : null;

        if (destroy) {
            this.removeHistory(this.modalHistory.length - 1);
        }

        let timer = this.modalHistory.length === 0 ? this.timer : 0;
        if (this.modalHistory.length === 0) {
            document.body.style.overflow = 'auto';
        }

        if (modal) this._fadeOut(modal, timer);
        if (dimLayer) this._fadeOut(dimLayer, timer);
        if (modalContent) this._fadeOut(modalContent, timer);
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
        if (index >= 0 && index < this.modalHistory.length) {
            this.modalHistory.splice(index, 1);
        }
    }

    _fadeIn(element, duration) {
        if (!element) return;
        element.style.opacity = 0;
        // display 값을 강제할 때 기존 display 타입을 보존하려면 더 복잡하지만, 기본적으로 flex 사용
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
            document.body.style.overflow = 'auto';
        }, duration);
    }
}
const modal = new ModalDialog();

const _showModal = (btnName, modalId, callback) => {
    document.querySelector(btnName).addEventListener('click', function(e){
        e.stopPropagation();   
        e.preventDefault();
        modal.confirm(modalId, 
            function (res) {
                if (res) {
                    if (callback) {
                        callback(e);
                    }
                }
            }
        );
    });
}


// modal.confirm('#myModal', function(result) {
//     if (result) {
//         console.log("Confirmed!");
//     }
// });