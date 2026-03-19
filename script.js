const charConfigs = {
  kao: {
    bg: 'https://i.imgur.com/Hq64jsT.png',
    puzzleImg: 'https://i.imgur.com/Hq64jsT.png',
    story: [
      // ===== ACT 1 =====
      { name: "Narrator", text: "Ngày Tết, Kao trở về nhà cũ...", choices:[{text:"Tiếp tục", next:1}] },
      { name: "Kao", text: "Tôi bước qua dòng người đông, tim đập lạ lùng...", choices:[{text:"Nhìn người phụ nữ", next:2}] },
      { name: "Kao", text: "Người phụ nữ đứng yên. Ánh mắt chạm tôi, tim chậm lại...", choices:[{text:"Tiếp tục", next:3}] },
      { name: "Hệ thống", text: "TRIGGER JIGSAW (ACT 1): Khoảnh khắc ánh mắt chạm nhau.", isPuzzle:true, next:4 },
      { name: "Jane", text: "Chị về rồi à?", choices:[{text:"Nghe câu trả lời", next:5}] },
      { name: "Kao", text: "Xin lỗi… chúng ta quen nhau sao?", choices:[{text:"Nghe Jane nói", next:6}] },
      { name: "Jane", text: "Quen. Ở đây, không chỉ ở đây.", choices:[{text:"Tôi không nhớ", next:7}] },
      { name: "Kao", text: "Cổ họng khô, trí nhớ trống rỗng...", choices:[{text:"Hỏi tên", next:8}] },
      { name: "Jane", text: "Jane.", choices:[{text:"Tiếp tục", next:9}] },
      { name: "Jane", text: "Tết nào em cũng đứng ở đây để đợi chị về.", choices:[{text:"ACT 2 bắt đầu", next:10}] },

      // ===== ACT 2 =====
      { name: "Narrator", text: "Thời gian trôi theo đường thẳng? Không, với Kao mỗi năm đều lặp lại.", choices:[{text:"Tiếp tục", next:11}] },
      { name: "Kao", text: "Một năm nữa, cổng sân nhà cũ, và Jane vẫn đứng đó.", choices:[{text:"Nhìn Jane", next:12}] },
      { name: "Jane", text: "Chị về rồi à?", choices:[{text:"Nghe câu này quen lạ", next:13}] },
      { name: "Narrator", text: "Jane mở hộp nhỏ: ảnh, video, giấy viết tay...", choices:[{text:"Xem hộp", next:14}] },
      { name: "Hệ thống", text: "TRIGGER JIGSAW (ACT 2): Ký ức tồn tại ngoài trí nhớ.", isPuzzle:true, next:15 },
      { name: "Kao", text: "Nếu em nói đúng, tôi đã quên rất nhiều lần...", choices:[{text:"Tiếp tục", next:16}] },
      { name: "Kao", text: "Nhưng nếu tôi luôn quên em, tại sao em vẫn ở đây?", choices:[{text:"Nghe Jane trả lời", next:17}] },
      { name: "Jane", text: "Vì yêu chị không cần ký ức.", choices:[{text:"Tiếp tục", next:18}] },

      // ===== ACT 3 =====
      { name: "Narrator", text: "Có những sự thật nằm im lặng...", choices:[{text:"Tiếp tục", next:19}] },
      { name: "Kao", text: "Tôi thấy vết xước nhỏ trên cổ tay...", choices:[{text:"Tiếp tục", next:20}] },
      { name: "Narrator", text: "Chiếc khăn đỏ cũng vậy, luôn mang theo.", choices:[{text:"Nghe Jane hỏi", next:21}] },
      { name: "Jane", text: "Chiếc khăn này… chị mua từ khi nào?", choices:[{text:"Suy nghĩ", next:22}] },
      { name: "Kao", text: "Tôi không nhớ, nhưng nếu không có nó, thiếu một thứ gì đó quan trọng.", choices:[{text:"Tiếp tục", next:23}] },
      { name: "Hệ thống", text: "TRIGGER JIGSAW (ACT 3): Ký ức bị khóa bắt đầu rạn nứt.", isPuzzle:true, next:24 },
      { name: "Narrator", text: "Tim Kao nhói lên, nhận ra một điều gì đó mơ hồ.", choices:[{text:" Tiếp tục", next:20}] },

      // ===== ACT 4 =====
      { name: "Narrator", text: "Đêm giao thừa, ánh đèn vàng chiếu trên phố...", choices:[{text:"Tiếp tục", next:25}] },
      { name: "Jane", text: "Em có nhớ tất cả những lần chúng ta gặp nhau?", choices:[{text:"Kao trả lời", next:26}] },
      { name: "Kao", text: "Em không nhớ… nhưng có gì đó quen lắm.", choices:[{text:"Tiếp tục", next:27}] },
      { name: "Jane", text: "Vì chị từng ở đó, từng sống cùng em… nhưng chị phải giữ ký ức.", choices:[{text:"Nghe Kao", next:28}] },
      { name: "Kao", text: "Vậy… chị chọn?", choices:[{text:"Nghe Jane", next:29}] },
      { name: "Jane", text: "Chị sẽ quên em. Nhưng em… hãy sống, tự chọn cuộc sống của mình.", choices:[{text:"Kết thúc", next:0}] }
    ]
  },

  jane: {
    bg: 'https://i.imgur.com/BewvmwR.jpeg',
    puzzleImg: 'https://i.imgur.com/BewvmwR.jpeg',
    story: [
      // ===== ACT 1 =====
      { name: "Narrator", text: "Jane biết thời gian lặp lại, mỗi vòng chỉ một ngày.", choices:[{text:"Tiếp tục", next:1}] },
      { name: "Jane", text: "Tôi đứng ở cùng một vị trí, đợi Kao trở về.", choices:[{text:"Quan sát Kao", next:2}] },
      { name: "Hệ thống", text: "TRIGGER JIGSAW (ACT 1): Khoảnh khắc Kao nhìn Jane như người xa lạ.", isPuzzle:true, next:3 },
      { name: "Narrator", text: "Tối đó, Jane bắt đầu ghi chép bằng chứng ngày Tết.", choices:[{text:"Tiếp tục", next:4}] },
      { name: "Narrator", text: "Những năm sau, kết thúc luôn giống nhau: Kao quên.", choices:[{text:"Tiếp tục", next:5}] },
      { name: "Hệ thống", text: "TRIGGER JIGSAW (ACT 2): Jane chấp nhận mình là người duy nhất giữ ký ức.", isPuzzle:true, next:6 },
      { name: "Jane", text: "Em chỉ cần chị xuất hiện… là đủ rồi.", choices:[{text:"Tiếp tục", next:7}] },

      // ===== ACT 3 =====
      { name: "Narrator", text: "Jane quan sát từng chi tiết nhỏ của Kao: khăn đỏ, vết xước…", choices:[{text:"Tiếp tục", next:8}] },
      { name: "Jane", text: "Từng năm tôi thử cách khác nhau: kể chi tiết, chỉ để Kao quan sát, hay chỉ đặt vật kỷ niệm trước mặt.", choices:[{text:"Tiếp tục", next:9}] },
      { name: "Hệ thống", text: "TRIGGER JIGSAW (ACT 3): Sự thật về vòng lặp và ký ức.", isPuzzle:true, next:10 },

      // ===== ACT 4 =====
      { name: "Jane", text: "Đêm giao thừa, tôi phải từ bỏ ký ức để Kao được tự do.", choices:[{text:"Tiếp tục", next:11}] },
      { name: "Kao", text: "Nếu chị luôn quên em… tại sao em vẫn ở đây?", choices:[{text:"Nghe Jane", next:12}] },
      { name: "Jane", text: "Vì yêu chị không cần ký ức. Chị sẽ quên em, nhưng em hãy sống.", choices:[{text:"Kết thúc", next:0}] }
    ]
  }
};




let currentData = null;
let currentStep = 0;
let draggedPiece = null;
let PIECE_SIZE = 80;
let lastSoundTime = 0;

/**
 * 1. KHỞI CHẠY & CHỌN NHÂN VẬT
 */
window.onload = () => {
    const root = getComputedStyle(document.documentElement);
    PIECE_SIZE = parseInt(root.getPropertyValue('--piece-size')) || 80;
};

document.getElementById('btn-start-game').onclick = () => {
    playSnd('snd-click');
    document.getElementById('bgm-main').play();
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('char-selection').classList.remove('hidden');
};

document.getElementById('choose-kao').onclick = () => selectRole('kao');
document.getElementById('choose-jane').onclick = () => selectRole('jane');

function selectRole(role) {
    playSnd('snd-click');
    currentData = charConfigs[role];
    document.getElementById('char-selection').classList.add('hidden');
    document.getElementById('game-viewport').classList.remove('hidden');
    document.getElementById('game-viewport').style.backgroundImage = `url(${currentData.puzzleImg})`;
    renderStep();
}

/**
 * 2. HIỆU ỨNG CHỮ CHẠY ĐỒNG NHẤT MỌI THIẾT BỊ (FIX IOS CHẬM)
 */
function renderStep() {
    const data = currentData.story[currentStep];
    const textEl = document.getElementById('text-content');
    const nameEl = document.getElementById('name-tag');
    const choicesEl = document.getElementById('choices-area');

    nameEl.innerText = data.name || "";
    textEl.innerText = "";
    choicesEl.innerHTML = "";

    let i = 0;
    const fullText = data.text;
    
    // Tốc độ mong muốn: 45ms mỗi ký tự
    const typingSpeed = 45; 
    let lastUpdateTime = performance.now();
    let accumulatedTime = 0;

    function type(currentTime) {
        if (i >= fullText.length) {
            if (data.isPuzzle) setTimeout(startPuzzle, 1000);
            else renderChoices(data.choices, choicesEl);
            return;
        }

        const deltaTime = currentTime - lastUpdateTime;
        lastUpdateTime = currentTime;
        accumulatedTime += deltaTime;

        // Vòng lặp này đảm bảo nếu trình duyệt (như Safari iOS) bị lag/khựng, 
        // nó sẽ tự động hiện nhiều chữ cùng lúc để bù lại thời gian đã mất,
        // giúp tốc độ kết thúc câu luôn đồng nhất trên mọi máy.
        while (accumulatedTime >= typingSpeed && i < fullText.length) {
            textEl.innerHTML += fullText.charAt(i);
            
            // Phát âm thanh bàn phím nhẹ nhàng mỗi 3 ký tự
            const now = performance.now();
            if (i % 3 === 0 && (now - lastSoundTime > 130)) {
                playSnd('snd-type');
                lastSoundTime = now;
            }
            
            i++;
            accumulatedTime -= typingSpeed;
        }

        requestAnimationFrame(type);
    }
    
    requestAnimationFrame(type);
}

function renderChoices(choices, container) {
    choices.forEach(c => {
        const btn = document.createElement('button');
        btn.innerText = c.text;
        btn.onclick = () => {
            playSnd('snd-click');
            if (c.next === 0) location.reload();
            else { currentStep = c.next; renderStep(); }
        };
        container.appendChild(btn);
    });
}

/**
 * 3. HỆ THỐNG GHÉP HÌNH (JIGSAW)
 */
function startPuzzle() {
    document.getElementById('puzzle-overlay').classList.remove('hidden');
    initPuzzle();
}

function initPuzzle() {
    const board = document.getElementById('puzzle-board');
    const bin = document.getElementById('pieces-bin');
    const size = 3; 
    
    board.innerHTML = ''; bin.innerHTML = '';
    const totalSize = size * PIECE_SIZE;
    board.style.width = `${totalSize}px`;
    board.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    let pieces = [];
    for (let i = 0; i < size * size; i++) {
        const slot = document.createElement('div');
        slot.className = 'slot'; 
        slot.dataset.index = i;
        slot.ondragover = e => e.preventDefault();
        slot.ondrop = handleDrop;
        board.appendChild(slot);

        const p = document.createElement('div');
        p.className = 'piece'; 
        p.draggable = true; 
        p.dataset.index = i;
        p.style.backgroundImage = `url(${currentData.puzzleImg})`;
        p.style.backgroundSize = `${totalSize}px ${totalSize}px`;
        
        const x = (i % size) * PIECE_SIZE;
        const y = Math.floor(i / size) * PIECE_SIZE;
        p.style.backgroundPosition = `-${x}px -${y}px`;

        p.ondragstart = e => { draggedPiece = e.target; };
        
        // Touch events cho điện thoại
        p.addEventListener('touchstart', handleTouchStart, { passive: false });
        p.addEventListener('touchmove', handleTouchMove, { passive: false });
        p.addEventListener('touchend', handleTouchEnd, { passive: false });

        pieces.push(p);
    }
    pieces.sort(() => Math.random() - 0.5).forEach(p => bin.appendChild(p));
}

function handleDrop(e) {
    e.preventDefault();
    const target = e.target.closest('.slot');
    if (target && target.childNodes.length === 0) {
        target.appendChild(draggedPiece);
        playSnd('snd-drop');
        checkWin();
    }
}

function handleTouchStart(e) {
    e.preventDefault();
    draggedPiece = e.target;
    draggedPiece.style.opacity = "0.7";
    draggedPiece.style.position = "fixed";
    draggedPiece.style.zIndex = "1000";
}

function handleTouchMove(e) {
    e.preventDefault();
    if (!draggedPiece) return;
    const touch = e.touches[0];
    draggedPiece.style.left = touch.pageX - PIECE_SIZE / 2 + 'px';
    draggedPiece.style.top = touch.pageY - PIECE_SIZE / 2 + 'px';
}

function handleTouchEnd(e) {
    if (!draggedPiece) return;
    draggedPiece.style.opacity = "1";
    draggedPiece.style.position = "static";
    
    const touch = e.changedTouches[0];
    const elemBelow = document.elementFromPoint(touch.clientX, touch.clientY);
    const slot = elemBelow ? elemBelow.closest('.slot') : null;

    if (slot && slot.childNodes.length === 0) {
        slot.appendChild(draggedPiece);
        playSnd('snd-drop');
        checkWin();
    } else {
        document.getElementById('pieces-bin').appendChild(draggedPiece);
    }
    draggedPiece = null;
}

function checkWin() {
    const slots = document.querySelectorAll('.slot');
    let correct = 0;
    slots.forEach(slot => {
        const p = slot.firstChild;
        if (p && parseInt(p.dataset.index) === parseInt(slot.dataset.index)) correct++;
    });

    if (correct === slots.length) {
        playSnd('snd-win');
        document.getElementById('message').innerText = "HỒI ỨC ĐÃ KHỚP LẠI";
        setTimeout(() => {
            document.getElementById('puzzle-overlay').classList.add('hidden');
            currentStep++; 
            renderStep();
        }, 2000);
    }
}

/**
 * 4. HÀM PHÁT ÂM THANH (TỐI ƯU CHO IOS/MOBILE)
 */
function playSnd(id) {
    const s = document.getElementById(id);
    if (s) {
        const clone = s.cloneNode();
        
        if (id === 'snd-type') {
            clone.volume = 0.15; // Nhẹ nhàng
            clone.playbackRate = 1.0 + Math.random() * 0.3; // Ngẫu nhiên nhịp điệu bàn phím
        } else {
            clone.volume = 0.5;
        }
        
        const playPromise = clone.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {});
        }
        
        // Tự động giải phóng RAM sau khi phát xong (Cực kỳ quan trọng trên iOS)
        clone.onended = () => clone.remove();
    }
}

document.getElementById('btn-reset-puzzle').onclick = () => {
    playSnd('snd-click');
    initPuzzle();
};