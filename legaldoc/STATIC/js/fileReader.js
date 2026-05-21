// 파일첨부
function fileReaderJS(target, obj){
    var _this = this;
    this.target = document.querySelector(target);
    this.els = {
        input: this.target.querySelector('input[type="file"]'),
        output: this.target.querySelector('.fileOutput'),
        counter: this.target.querySelector('.file-count'),
    };
    this.button = document.querySelector(obj.button);
    this.values = new DataTransfer();
    this.type = obj.type;
    this.placeholder = obj.placeholder;
    this.max = obj.max;
    this.fileSizeLimit = 5 * 1024 * 1024;
    this.count = 0;

    // 형식 확인 
    this.acceptCheck = function(type){
        let accept = _this.els.input.accept.split(',');
        return accept.indexOf(type) == -1 ? false:true;
    }
    // 첨부 
    this.changeFile = function(event){
        event.preventDefault(); //submit 할때 새로고침 되는것을 방지
        var files = this.files;
        var reader;
        var file;   
        _this.values = new DataTransfer();
        _this.els.output.innerHTML = '';
        if(_this.placeholder){
            _this.creatholder();
        }
        
        for (var i = 0; i < files.length; i++) {
            if(i < _this.max){
                file = files[i];
                reader = new FileReader();
                _this.values.items.add(file);
                reader.onload = (function(file) {
                    return function(e) {
                        if(_this.acceptCheck(file.type) && file.size <= _this.fileSizeLimit){
                            _this.els.output.classList.add('checked');
                            _this.fileValues(file, e);
                            fieldMessage(_this.els.input, "");

                            _this.target.classList.remove('field_error');
                        } else if(file.size > _this.fileSizeLimit){
                           _this.els.output.classList.remove('checked');
                           fieldMessage(_this.els.input, "* 파일 형식이 올바르지 않습니다.  or  * 파일 크기가 제한을 초과했습니다.", false);
                           vertifyfailed(_this.target);
                        }else {
                           _this.els.output.classList.remove('checked');
                           fieldMessage(_this.els.input, "* 파일 형식이 올바르지 않습니다.  or  * 파일 크기가 제한을 초과했습니다.", false);
                           vertifyfailed(_this.target);
                        }
                    };
                })(file);
                reader.readAsDataURL(file);
            }
        }
        _this.els.input.files = _this.values.files;
    }
    // value retrun
    this.fileValues = function(file, event){
        if(_this.type === 'text'){
            _this.fileText(file.name);
        } else if(_this.type === 'images'){
            _this.fileImages(event.target.result);
        } else if(_this.type === 'video'){
            _this.fileVideo(event.target.result);
        }
    }
    this.fileText = function(fileName) {
        var div1, div2, text, btn, label = "";
        div1 = document.createElement('div');
        div2 = document.createElement('div');
        text = document.createElement('span');
        div1.className = 'file-text-prev';
        div2.className = 'file-text-box';

        text.textContent = fileName;
        btn = _this.createBtn();
        div2.append(text, btn);
        div1.append(div2);

        //  files.name
        if(_this.els.input.getAttribute('multiple') == ''){
            _this.count++;
            if(_this.els.output.querySelector('.output-placeholder')){
                _this.els.output.querySelector('.output-placeholder').remove();
            }
        } else {
            _this.count = 0;
            _this.els.output.innerHTML = '';
        }
        _this.els.output.append(div1);

        btn.addEventListener('click', function(e) {
            e.preventDefault();
            _this.deleteFile(this);
        }, false);
        _this.counter(_this.count);
    }
    this.fileImages = function(src){
        var div1, div2, img, btn, label = "";
        div1 = document.createElement('div');
        div2 = document.createElement('div');
        div1.className = 'file-images-prev';
        div2.className = 'file-images-box';

        img = _this.createImage(src);
        btn = _this.createBtn();
        div2.append(img, btn);
        div1.append(div2);

       if(_this.els.input.getAttribute('multiple') == ''){
            _this.count++;
        } else {
            _this.count = 0;
            _this.els.output.innerHTML = '';    
        }
        _this.els.output.append(div1);

        btn.addEventListener('click', function(e) {
            e.preventDefault();
            _this.deleteFile(this);
        }, false);
        _this.counter(_this.count);
    }
    this.fileVideo = function(src){
        var div1, div2, video, btn, label = "";
        div1 = document.createElement('div');
        div2 = document.createElement('div');
        div1.className = 'file-video-prev';
        div2.className = 'file-video-box';

        video = _this.createVideo(src);
        btn = _this.createBtn();
        div2.append(video, btn);
        div1.append(div2);
        _this.els.output.append(div1);
        _this.count++;
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            _this.deleteFile(this);
        }, false);
        _this.counter(_this.count);
    }
    this.counter = function(number){
        if(_this.els.counter) {
            _this.els.counter.innerText = number;
            if(number > 0){
                _this.els.counter.classList.add('active');
            } else {
                _this.els.counter.classList.remove('active');
            }
        }
        if(number == 0){
            _this.els.output.classList.remove('checked');
        }
    }
    this.createImage = function(src) {
        let img;
        img = new Image();
        img.src = src;
        return img;
    }
    this.createVideo = function(src) {
        let video;
        video = document.createElement('video');
        video.width = '100%';
        video.height = '100%';
        video.src = src;
        return video;
    }
    this.createBtn = function(){
        let btn;
        btn = document.createElement('div');
        btn.className = 'removeItem';
        return btn;
    }
    this.creatholder = function(){
        let div;
        div = document.createElement('div');
        div.className = 'output-placeholder';
        div.innerText = _this.els.input.getAttribute('placeholder');
        _this.els.output.append(div);
    }
    this.deleteFile = function(element){
        let parent, nodes, index;
        parent = element.closest(`.file-${_this.type}-prev`);
        nodes = [..._this.els.output.children];
        index = nodes.indexOf(parent);
        parent.remove();

        _this.values.items.remove(index);
        _this.els.input.files = _this.values.files;
        _this.count--;
        if(_this.placeholder){
            if(_this.type === 'text'){
                _this.creatholder();
            }
        }
        _this.counter(_this.count);
    }
    this.ready = function() {
        if(_this.placeholder){
            if(_this.type === 'text'){
                _this.creatholder();
            }
        }

        _this.target.addEventListener('click', function(e){
             _this.els.input = _this.target.querySelector('input[type="file"]');
             _this.els.output = _this.target.querySelector('.fileOutput');
        });
        _this.target.querySelector('input[type="file"]').addEventListener('change',_this.changeFile);

        _this.target.addEventListener('dragover', function (e) {
            _this.target.classList.add('dragover');
        });

        //박스 밖으로 drag가 나갈 때
        _this.target.addEventListener('dragleave', function (e) {
            _this.target.classList.remove('dragover');
        });

        //박스 안에 drop 했을 때
        _this.target.addEventListener('drop', function (e) {
            _this.target.classList.remove('dragover');
        });

        if(_this.button){
            _this.button.addEventListener('click', function(e){
                e.preventDefault();
                _this.els.input.click();
            });
        }
    };
    this.ready();
}