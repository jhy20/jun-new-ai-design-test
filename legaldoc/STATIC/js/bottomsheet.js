 const bottomSheetJS = function (
    target = '.bottomSheet-container', 
    option = { 
        overlay : '.bottomSheet-container .overlay',
        content : ".bottomSheet",   // content
        head : '.bs_head',
        handler : ".bottomSheet .bs_dragable",       // handler 
        scroller : '.bs_content',
        timer: 300,                 // transition timer
        touch : {
            clientRect : [],
            isTuche : false,        // touch press 
            touchMoveY : 0,         // current move Y
            touches : [],           // touch object
        },
        callback : null,            // Callback
        expand : {
            expandable : true,     // 확장 여부
            max: 1,               // 최대크기를 제한합니다.
            min: 60,                // 최소크기를 제한합니다.
            state : 'minimize',     // 확장 상태
        } 
    }
){
    _this = this;
    this.body = document.querySelector('body');
    this.target = document.querySelector(target);
    this.overlay = document.querySelector(option.overlay);
    this.bottomSheet = document.querySelector(option.content);
    this.head = document.querySelector(option.head);
    this.scroller = document.querySelector(option.scroller);
    this.handler = document.querySelector(option.handler);
    this.touch = option.touch;
    this.option = option;
    this.window = window;
    this.option.expand.max = option.expand.max / this.window.innerHeight * 100;
    this.option.expand.min = 100 - (option.expand.max / this.window.innerHeight * 100);
    this.pointerY = false;
    this.startClientRect = [];
    this.getDirection = (e) =>  {
        if(_this.startClientRect.top >= _this.bottomSheet.getBoundingClientRect().top){
            return 'up';
        } else {
            return 'down';
        }
    }
    this.calcPer = (value) => {
        return value / _this.window.innerHeight * 100;
    }
    this.setPosition = (value) => {
        _this.bottomSheet.style.top = Math.max(_this.option.expand.max, Math.min(_this.option.expand.min, value)) + '%';
    }
    this.touchPosition = (e) => {
        return e.touches ? e.touches[0] : e;
    }
    this.touchStart = (e) =>{
        // console.log('touchStart');
        _this.startClientRect = _this.bottomSheet.getBoundingClientRect(); // 시작 위치 기록
        _this.touch.isTuche = true;
        _this.handler.style.cursor = document.body.style.cursor = "grabbing";
        _this.bottomSheet.classList.add("not-selectable");
        _this.pointerY = _this.touchPosition(e).pageY;
    }
    this.touchMove = (e) =>{
        // console.log('touchMove');
        if (_this.touch.isTuche === false) return

        // 터치 좌표와 실제 오브젝트 좌표의 차이를 계산 후 백분율로 치환.
        diffy = _this.calcPer(_this.pointerY - _this.touchPosition(e).pageY);

        // sheet 오브젝트의 top 위치를 백분율로 치환.
        current = _this.calcPer(_this.bottomSheet.getBoundingClientRect().top);

        // 현재 위치 - 이동한 좌표를 뺀 좌표로 이동합니다.   
        _this.setPosition(current - diffy);

        // 이동 위치만큼 터치 Y값을 변경합니다.
        _this.pointerY = _this.touchPosition(e).pageY;
    }
    this.touchEnd = (e) =>{
        // if(e.target == _this.overlay) return false;

        // console.log('touchEnd');
        _this.touch.isTuche = false;
        _this.bottomSheet.classList.remove("not-selectable");

        if(_this.startClientRect.top || _this.startClientRect.top === 0){
            direction = _this.getDirection();
            if(direction === 'up' && _this.option.expand.expandable === true){
                // 이동한 높이값이 남은높이값의  1 / 3 보다 크면 확장합니다.
                // 이동한 높이값이 남은높이값의  1 / 3 보다 작으면 되돌립니다. 
                // 최대화 상태일태 위로 이동시 상태 유지
                rover = _this.startClientRect.top/3;
                moved = _this.startClientRect.top - _this.bottomSheet.getBoundingClientRect().top;

                _this.option.expand.state !== 'maximize' ?
                    rover > moved ? _this.minimize():_this.maximize():false;

            } else {
                // 현재 높이값이 뷰사이즈보다 크면 최대확장 상태,
                // 현재 높이값이 뷰사이즈보다 작으면 최소 확장상태,
                // 현재 높이값이 최소 확장상태면 바텀시트를 닫습니다.

                // 이동한 높이값이 남은높이값의  1 / 3 보다 크면 확장합니다.
                // 이동한 높이값이 남은높이값의  1 / 3 보다 작으면 되돌립니다. 
                // 전체화면 일때 - 기본크기의 좌표 y ; 
                height = _this.option.expand.state === 'maximize' ? (_this.touch.clientRect.top - _this.touch.clientRect.height):_this.startClientRect.height;
                rover = height/3;
                moved =  _this.startClientRect.height - _this.bottomSheet.getBoundingClientRect().height;
                _this.option.expand.state === 'maximize' ? 
                    rover > moved ? _this.maximize():_this.minimize():
                    rover > moved ? _this.minimize():_this.close();
            }
        } 
    }
    this.minimize = (e) =>{
        // console.log('최소화');
        _this.setPosition(100 - (_this.touch.clientRect.height / _this.window.innerHeight * 100));
        _this.option.expand.state = 'minimize';
        _this.target.classList.remove('maximize');
    }
    this.maximize = (e) =>{
        // console.log('쵀대화');
        _this.setPosition(_this.option.expand.max);
        _this.option.expand.state = 'maximize';
        _this.target.classList.add('maximize');
    }
    this.open = (e) =>{
        // console.log('열기');
        _this.body.style.overflow = 'hidden';
        _this.target.setAttribute("aria-hidden", false);
        // _this.history('open');
    }
    this.close = (e) =>{
        // console.log('닫기');
        // 닫기전 최초 크기로 변경.
        _this.body.style.overflow = 'auto';
        _this.target.setAttribute("aria-hidden", true);
        _this.minimize();
    }
    this.callback = (e) => {
        // callback
        console.log('콜백');
    }
    // scrolling define
    this.scrolling = (e) => {
        _this.scroller.scrollTop > 0 ? 
            _this.head.classList.add('scrollDown'):
            _this.head.classList.remove('scrollDown');
    }
    this.history = function(log){
        // 히스토리 추가 
        if(log){
            history.pushState(log, log, document.location.href + '#'+log)
        } else {
            history.pushState(null, null, document.location.href);
        }
    }
    this.resize = (e) => {
        // console.log('resize');
        _this.window = window;
        _this.close();
    }
    this.ready = (e) => {
        //  초기값 저장
        _this.touch.clientRect = _this.bottomSheet.getBoundingClientRect();

        // touch start event
        _this.handler.addEventListener("touchstart", _this.touchStart);
        _this.handler.addEventListener("mousedown", _this.touchStart);

        // touch mover event
        _this.window.addEventListener("touchmove", _this.touchMove);
        _this.window.addEventListener("mousemove", _this.touchMove);
        _this.window.addEventListener("touchend", _this.touchEnd);
        _this.window.addEventListener("mouseup", _this.touchEnd);

        // overlay, handler click close 
        _this.overlay.addEventListener("click", _this.close);
        _this.handler.addEventListener("click", _this.close);

        // content scrolling event
        _this.scroller.addEventListener('scroll', _this.scrolling);

        // history 
        window.onpopstate = (e) =>{
            let state = JSON.stringify(e.state);
            if(state == 'null'){
                _this.close();
            }
        }
    }
    this.ready();
}