
/* Interactive Coffee App (CreateJS)
 * Scenes:
 * 0 - History (text + audio)
 * 1 - Beans (3 buttons)
 * 2 - Menu (3 buttons)
 * 3 - Tips & Quiz
 *
 * Assets located in /media: bean.png, cup.png, pattern-bg.jpg, click.wav, history.wav
 */

var stage, queue;
var currentScene = 0;
function init() {
    stage = new createjs.Stage("canvas");
    createjs.Touch.enable(stage);
    stage.enableMouseOver(10);
    createjs.Ticker.framerate = 30;
    createjs.Ticker.on("tick", stage);

    // Preload assets
    queue = new createjs.LoadQueue();
    queue.installPlugin(createjs.Sound);
    queue.on("complete", setup);
    queue.loadManifest([
        {id:"bean", src:"media/bean.png"},
        {id:"cup", src:"media/cup.png"},
        {id:"bg", src:"media/pattern-bg.jpg"},
        {id:"click", src:"media/click.wav"},
        {id:"history", src:"media/history.wav"}
    ]);
}

function setup() {
    // background
    var bg = new createjs.Bitmap(queue.getResult('bg'));
    bg.scaleX = 1; bg.scaleY = 1;
    stage.addChild(bg);

    // container for scenes
    window.scenes = [];
    for (var i=0;i<4;i++) {
        var ct = new createjs.Container();
        ct.visible = false;
        stage.addChild(ct);
        scenes.push(ct);
    }

    buildHistoryScene(scenes[0]);
    buildBeansScene(scenes[1]);
    buildMenuScene(scenes[2]);
    buildTipsScene(scenes[3]);

    gotoScene(0);
}

function playClick() { createjs.Sound.play('click'); }

function gotoScene(i) {
    scenes.forEach(function(s){ s.visible = false; });
    scenes[i].visible = true;
    currentScene = i;
}

function buildHeader(container, titleText) {
    var header = new createjs.Text(titleText, "36px Georgia", "#5a3e2b");
    header.x = 40; header.y = 18;
    container.addChild(header);
}

function makeButton(label, x, y, w, h) {
    var cont = new createjs.Container();
    var bg = new createjs.Shape();
    bg.graphics.beginFill("#7b4f36").drawRoundRect(0,0,w,h,8);
    var txt = new createjs.Text(label, "18px Georgia", "#fff");
    txt.x = w/2; txt.y = h/2; txt.textAlign = 'center'; txt.textBaseline='middle';
    cont.addChild(bg, txt);
    cont.x = x; cont.y = y;
    cont.cursor = 'pointer';
    cont.on('click', function(e){ playClick(); });
    return cont;
}

function buildHistoryScene(container) {
    buildHeader(container, "Sejarah Kopi");
    var body = new createjs.Text("Kopi berasal dari Ethiopia — legenda Kaldi dan kambingnya — lalu menyebar ke Yaman dan dunia.", "20px Georgia", "#3e2b22");
    body.x = 60; body.y = 100; body.lineWidth = 1160;
    container.addChild(body);

    // audio
    var audioBtn = makeButton('Play Narasi', 60, 320, 160, 44);
    audioBtn.on('click', function(){
        createjs.Sound.play('history');
    });
    container.addChild(audioBtn);

    var nextBtn = makeButton('Lanjut →', 1080, 620, 160, 44);
    nextBtn.on('click', function(){ gotoScene(1); });
    container.addChild(nextBtn);
}

function buildBeansScene(container) {
    buildHeader(container, "Jenis Biji Kopi");
    var info = new createjs.Text("Klik salah satu untuk melihat deskripsi", "20px Georgia", "#3e2b22");
    info.x = 60; info.y = 100;
    container.addChild(info);

    var btnA = makeButton('Arabica', 120, 180, 180, 54);
    btnA.on('click', function(){ showBeanDesc('Arabica — asal Ethiopia & Amerika Latin. Rasa lembut, aromatik.'); });

    var btnR = makeButton('Robusta', 360, 180, 180, 54);
    btnR.on('click', function(){ showBeanDesc('Robusta — Afrika & Asia. Pahit, kafein tinggi, body kuat.'); });

    var btnL = makeButton('Liberica', 600, 180, 180, 54);
    btnL.on('click', function(){ showBeanDesc('Liberica — Filipina. Rasa floral unik.'); });

    container.addChild(btnA, btnR, btnL);

    var desc = new createjs.Text('', '18px Georgia', '#4b362e');
    desc.x = 60; desc.y = 260; desc.lineWidth = 1160;
    container.addChild(desc);

    function showBeanDesc(t) {
        desc.text = '☕ ' + t;
    }

    var back = makeButton('← Kembali', 60, 620, 160, 44);
    back.on('click', function(){ gotoScene(0); });
    var next = makeButton('Lanjut →', 1080, 620, 160, 44);
    next.on('click', function(){ gotoScene(2); });
    container.addChild(back, next);
}

function buildMenuScene(container) {
    buildHeader(container, 'Menu Kopi');
    var info = new createjs.Text('Pilih menu untuk melihat resep sederhana', '20px Georgia', '#3e2b22');
    info.x = 60; info.y = 100;
    container.addChild(info);

    var btnE = makeButton('Espresso', 120, 180, 200, 54);
    btnE.on('click', function(){ showMenu('Espresso','18-20g kopi\nEkstraksi 25-30s\nHasil 30-40ml'); });

    var btnP = makeButton('Pour-over', 360, 180, 200, 54);
    btnP.on('click', function(){ showMenu('Pour-over','20g kopi : 300g air\nBloom 30s\nTotal 2:30-3:00'); });

    var btnC = makeButton('Cold Brew', 600, 180, 200, 54);
    btnC.on('click', function(){ showMenu('Cold Brew','Rasio 1:8\nRendam 12-18 jam\nSaring & sajikan'); });

    container.addChild(btnE, btnP, btnC);

    var recip = new createjs.Text('', '18px Georgia', '#4b362e');
    recip.x = 60; recip.y = 260; recip.lineWidth = 1160;
    container.addChild(recip);

    function showMenu(title, text) {
        recip.text = '🍶 ' + title + '\n' + text;
    }

    var back = makeButton('← Kembali', 60, 620, 160, 44);
    back.on('click', function(){ gotoScene(1); });
    var next = makeButton('Lanjut →', 1080, 620, 160, 44);
    next.on('click', function(){ gotoScene(3); });
    container.addChild(back, next);
}

function buildTipsScene(container) {
    buildHeader(container, 'Tips & Trik');
    var tips = [
        'Giling kopi sebelum diseduh untuk aroma maksimal.',
        'Gunakan air suhu 92–96°C untuk hasil seimbang.',
        'Rasio kopi:air ideal adalah 1:15 untuk hasil medium.'
    ];
    var tipText = new createjs.Text(tips[0], '20px Georgia', '#3e2b22');
    tipText.x = 60; tipText.y = 100; tipText.lineWidth = 1160;
    container.addChild(tipText);

    var tipIndex = 0;
    createjs.Ticker.on('tick', function(evt){
        // swap every ~3 seconds
        if(!tipText._lastTime) tipText._lastTime = evt.time;
        if(evt.time - tipText._lastTime > 3000) {
            tipIndex = (tipIndex+1) % tips.length;
            createjs.Tween.get(tipText).to({alpha:0},300).call(function(){ tipText.text = tips[tipIndex]; }).to({alpha:1},300);
            tipText._lastTime = evt.time;
        }
    });

    // Quiz
    var q = new createjs.Text('Quiz: Dari mana asal kopi menurut legenda?', '20px Georgia', '#3e2b22');
    q.x=60; q.y=240;
    container.addChild(q);

    // simple input using HTML overlay
    var input = document.createElement('input');
    input.type='text'; input.id='quizInput';
    input.placeholder='Ketik jawaban (contoh: Ethiopia)';
    input.style.position='absolute';
    input.style.left='200px';
    input.style.top='520px';
    input.style.width='400px';
    input.style.padding='8px';
    input.style.fontFamily='Georgia';
    document.body.appendChild(input);

    var checkBtn = makeButton('Cek Jawaban', 620, 512, 160, 40);
    checkBtn.on('click', function(){
        var ans = document.getElementById('quizInput').value.trim().toLowerCase();
        var res = {text:''};
        if(ans === 'ethiopia') res.text = '✅ Benar! Kopi berasal dari Ethiopia.';
        else res.text = '❌ Salah. Jawaban: Ethiopia.';
        result.text = res.text;
    });
    container.addChild(checkBtn);

    var result = new createjs.Text('', '18px Georgia', '#4b362e');
    result.x=60; result.y=560;
    container.addChild(result);

    var back = makeButton('← Kembali', 60, 620, 160, 44);
    back.on('click', function(){ 
        // remove input from body when leaving scene
        var inp = document.getElementById('quizInput');
        if(inp) inp.parentNode.removeChild(inp);
        gotoScene(2); 
    });
    container.addChild(back);
}

// start
window.addEventListener('load', init);
