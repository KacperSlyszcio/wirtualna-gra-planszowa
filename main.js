///////////////////////////////////////////////////////////////////////////////////////
//   Podziekowania:
/*
     Dla kolegi Oskara:
          Za przynoszenie monopoly we wtorki, dzięki czemu wpadłem na
          zamysł tej wspaniałej, ambitnej, epikurejskiej gry.
     Dla koleżanki Natali:
          Za znoszenie mojego narzekania podczas naprawiania 
          błedów w tym tysiącu linijek poezji. 
*/
///////////////////////////////////////////////////////////////////////////////////////
//   słowo wstępu:
//   ~Jeśli coś działa to tego nie ruszaj!~
//   -prawie każdy programista
///////////////////////////////////////////////////////////////////////////////////////
//   Zmienne Canvasu:
     const canvas = document.createElement('canvas');
     canvas.width = 800;
     canvas.height = 500;
     const ctx = canvas.getContext('2d');

     const angleToRadian = (angle) => {
               return angle * (Math.PI / 180);
     };

     ///////////////////
     //   poniższy fragment rozwiązuje problem niskiej rozdzielczości pomniejszonych obrazów
     ctx.imageSmoothingEnabled = true;
     ctx.imageSmoothingQuality = 'high';
///////////////////////////////////////////////////////////////////////////////////////
//   wczytywanie obrazów:
playersImg = new Image();
playersImg.src = 'playersimg.png';

startImg = new Image();
startImg.src = 'startimg.png';

eventImg = new Image();
eventImg.src = 'eventimg.png';

questionImg = new Image();
questionImg.src = 'questionimg.png';

failedImg = new Image();
failedImg.src = 'failedimg.png';

biggerFailImg = new Image();
biggerFailImg.src = 'biggerfail.png';

freedaysImg = new Image();
freedaysImg.src = 'freedays.png';
///////////////////////////////////////////////////////////////////////////////////////
//   kursor i myszka:

     const cursor = {
          x: 0, 
          y: 0
     }

     canvas.addEventListener('mousemove', (e) => {
          cursor.x = e.offsetX;
          cursor.y = e.offsetY;
     });

     canvas.addEventListener('click', () => {
          if(canvas.style.cursor !== 'pointer') return;

          if(UI.mood === 'question'){
               questions.list[gamePlay.actionIndex].check(questions.hoveredAnswer);
          }
     });

///////////////////////////////////////////////////////////////////////////////////////
//   akcje pól:

let qText = [//   Przy tworzeniu obiektów dane z tablicy są usuwane więc nie zajmuje ona dodatkowej pamięci RAM
     'Do czego sztuczna inteligencja może być wykorzystywana w edukacji?',
     'Jak AI może pomóc uczniowi w nauce?',
     'Jakie jest jedno z zagrożeń związanych z używaniem AI w edukacji?',
     'W jaki sposób nauczyciel może wykorzystać AI?',
     'Czym jest personalizacja nauczania z użyciem AI?',
     'Dlaczego warto sprawdzać odpowiedzi generowane przez AI?',
     'Jak AI może wspierać uczniów z trudnościami w nauce?',
     'Które zastosowanie AI w edukacji jest przykładem odpowiedzialnego użycia?',
     'Jakie zadanie AI wykonuje najlepiej w kontekście edukacji?',
     'Co powinien zrobić uczeń, korzystając z AI do nauki?'
];

let aText = [//   pierwsza z kolei odpowiedź w tabeli jest zawsze prawidłowa (w grze koleność odpowiedzi jest losowana)
     [
          'Wszystkie odpowiedzi są poprawne',
          'Automatyczne sprawdzanie prac',
          'Personalizacja nauki',
          'Pomoc nauczycielom w analizie postępów'
     ],
     [
          'Może tłumaczyć materiał krok po kroku',
          'Może zastąpić nauczyciela',
          'Może pisać sprawdziany za ucznia',
          'Może zwalniać z nauki'
     ],
     [
          'Bezrefleksyjne kopiowanie odpowiedzi',
          'Zbyt szybka nauka',
          'Lepsze zrozumienie materiału',
          'Większa motywacja ucznia'
     ],
     [
          'Do przygotowania materiałów dydaktycznych',
          'Do całkowitego zastąpienia lekcji',
          'Do oceniania bez kontroli',
          'Do karania uczniów'
     ],
     [
          'Dostosowanie tempa i treści do ucznia',
          'Uczenie wszystkich w identyczny sposób',
          'Losowe dobieranie tematów',
          'Skracanie programu nauczania'
     ],
     [
          'AI może się mylić lub podawać nieaktualne dane',
          'AI zawsze ma rację',
          'AI nie korzysta z internetu',
          'AI zna przyszłość'
     ],
     [
          'Dostosowując sposób tłumaczenia materiału',
          'Utrudniając dostęp do wiedzy',
          'Zwiększając ilość testów',
          'Oceniając bez sprawdzania'
     ],
     [
          'Używanie AI jako wsparcia, a nie zamiennika nauki',
          'Przepisanie odpowiedzi 1:1',
          'Oddanie pracy wygenerowanej przez AI',
          'Brak sprawdzania treści'
     ],
     [
          'Analizowanie i wyjaśnianie informacji',
          'Zastępowanie myślenia ucznia',
          'Podejmowanie decyzji za nauczyciela',
          'Ocenianie bez kryteriów'
     ],
     [
          'Traktować AI jako narzędzie pomocnicze',
          'Kopiować odpowiedzi bez zrozumienia',
          'Polegać na AI w 100%',
          'Nie sprawdzać źródeł'
     ]
];

class questions {//  zdecydowałem się na użycie klas ponieważ w każdym pytaniu są różne odpowiedzi i jedna prawidłowa
     static list = [];
     question;
     answears = [];
     correctAnswear;

     constructor(q, a, c){
          this.question = q;
          this.answears = a;
          this.correctAnswear = c;
     }

     randomizeAnswears(){//   Algorytm fishera-Yatesa
          for(let i = this.answears.length - 1; i > 0; i--){
               const j = Math.floor(Math.random() * (i + 1));
               [this.answears[i], this.answears[j]] = [this.answears[j], this.answears[i]];
          }
     }

     static checkedAnswer = undefined;
     static isCorrect = undefined;

     check(answer){
          if(this.correctAnswear === this.answears[answer]){
               players.list[gamePlay.player].changePoints(10);
               questions.isCorrect = true;
          }else {
               players.list[gamePlay.player].changePoints(-10);
               questions.isCorrect = false;
          }
          questions.checkedAnswer = answer;
     }

     static hoveredAnswer = undefined;

     static drawAnswearsButtons(){
          const ans = ['A', 'B', 'C', 'D'];
          let hover = false;

          for(let i = 0, j = -2; i < 4; i++, j++){
               const [buttonX, buttonY] = [canvas.width/2 + j*50, canvas.height/2+ 100]//      swoją drogą nauczyłem się tego trikuprzed chwilą

               if(cursor.x > buttonX && cursor.x < buttonX + 30 && cursor.y > buttonY && cursor.y < buttonY + 30 && questions.isCorrect === undefined){
                    ctx.fillStyle = 'rgba(0, 170, 255, 0.5)';
                    ctx.fillRect(buttonX, buttonY, 30, 30);
                    hover = true;
                    questions.hoveredAnswer = i;
               }else if(questions.isCorrect !== undefined && i === questions.checkedAnswer){
                    let a;
                    if(questions.isCorrect === false){
                         ctx.fillStyle = 'rgba(255, 59, 59, 0.5)';
                         a = '-';
                    }else{
                         ctx.fillStyle = 'rgba(46, 204, 113, 1)';
                         a = '+';
                    }
                    ctx.font = '15px Arial';
                    ctx.fillRect(buttonX, buttonY, 30, 30);
                    ctx.fillText(a + '10', canvas.width/2+55, canvas.height/2 -80);
               }

               ctx.strokeRect(buttonX, buttonY, 30, 30);
               ctx.font = '20px Arial';
               ctx.fillStyle = '#D6B4FF';
               ctx.fillText(ans[i], buttonX+15, buttonY+22)
          }

          canvas.style.cursor = hover ? 'pointer' : 'default';// tego triku też nauczyłem się przed chwilą
          // wyjaśnienie działania: 
          /*
               jest to skróciny zapis if-else. Schemat działania wygląda mniej więcej tak:

               zmienna_lub_właściwość = warunek ? wartość_jeśli_prawda : wartość_jeśli_fałsz;
          */

     }

};

for(let c = 0; c < qText.length; c++){
     questions.list.push(new questions(qText[c], aText[c], aText[c][0]));
}

const events = [
     //  Negatywne
     ["Nie sprawdziłeś odpowiedzi wygenerowanej przez AI. Rozprawka zawierała błędy.", -10],
     ["Skopiowałeś pracę wygenerowaną przez AI 1:1. Nauczyciel wykrył brak samodzielności.", -15],
     ["AI podało nieaktualne informacje. Uczysz się złych definicji.", -5],
     ["Za bardzo polegałeś na AI i nie myślałeś samodzielnie.", -8],
     ["Źle sformułowałeś prompt i dostałeś bezużyteczną odpowiedź.", -10],

     // Pozytywne
     ["Użyłeś AI do skutecznej powtórki materiału. Nauka poszła szybciej.", 10],
     ["AI pomogło ci zrozumieć trudne zagadnienie. Nagle wszystko stało się jasne.", 8],
     ["Sprawdziłeś informacje z AI w kilku źródłach. Pokazałeś odpowiedzialność cyfrową.", 12],
     ["Dobrze napisałeś prompt i otrzymałeś precyzyjną odpowiedź.", 7],
     ["Użyłeś AI jako korepetytora dopasowanego do twojego poziomu.", 15]
];

///////////////////////////////////////////////////////////////////////////////////////
//   pola planszy:

class fields{
     static list = [];

     x = 0;
     y = 0;
     rule = undefined;

     constructor(x, y, r){
          this.x = x;
          this.y = y;

          switch(fields.list.length){
               case 0:
                    this.rule = 'start';
                    break;
               case 7:
                    this.rule = 'failed';
                    break;
               case 11:
                    this.rule = 'freedays';
                    break;
               case 18:
                    this.rule = 'biggerFail';
                    break;
               default:
                    if(r%2 == 0)this.rule = 'question';
                    else this.rule = 'event';
          }
     }

     static action(field){
          if(fields.list[field].rule === 'event'){
               gamePlay.actionIndex = Math.floor(Math.random()*events.length);
               UI.mood = 'event';
               players.list[gamePlay.player].changePoints(events[gamePlay.actionIndex][1]);
          }else if(fields.list[field].rule === 'question'){
               questions.isCorrect = undefined;
               questions.checkedAnswer = undefined;
               gamePlay.actionIndex = Math.floor(Math.random()*questions.list.length);
               questions.list[gamePlay.actionIndex].randomizeAnswears();
               UI.mood = 'question';
          }else if(fields.list[field].rule === 'failed'){
               UI.mood = 'failed';
               players.list[gamePlay.player].block = true;
               gamePlay.next = true;
          }else if(fields.list[field].rule === 'freedays'){
               UI.mood = 'freedays';
               gamePlay.next = true;
          }else if(fields.list[field].rule === 'biggerFail'){
               UI.mood = 'Bfailed';
               players.list[gamePlay.player].field = 7;
               players.list[gamePlay.player].block = true;
               gamePlay.next = true;
          }else if(fields.list[field].rule === 'start'){
               players.list[gamePlay.player].changePoints(20);
               UI.mood = 'start';
          }

          gamePlay.dice = 0;
     }
}

{//  ograniczyłem scope by móc sobie zwinąć ten fragment w Visual Stiudio Code
     for(i = 0; i < 800; i+=100){
          fields.list.push(new fields(i, 0, (i/100)%2));
     }
     for(i = 100; i < 400; i+=100){
          fields.list.push(new fields(700, i, (i/100)%2));
     }
     for(i = 700; i > 0; i-=100){
          fields.list.push(new fields(i, 400, (i/100)%2));
     }
     for(i = 400; i > 0; i-=100){
          fields.list.push(new fields(0, i, (i/100)%2));
     }
}

///////////////////////////////////////////////////////////////////////////////////////
//   Tworzenie graczy:

class players{
     static list = [];
     static names = [];
     count = 0;
     x; 
     y;
     field = 0;
     points = 0;
     cutIcon = undefined;//   współrzędne wycinka pionka z playersImg
     block = false;

     constructor(){
          switch(players.list.length){
               case 0:
                    this.x = 0;
                    this.y = 0;
                    this.cutIcon = {x: 0, y: 0};
                    players.names.push('niebieski');
                    break;
               case 1:
                    this.x = 50;
                    this.y = 0;
                    this.cutIcon = {x: 512, y: 0};
                    players.names.push('zielony');
                    break;
               case 2:
                    this.x = 0;
                    this.y = 50;
                    this.cutIcon = {x: 0, y: 512};
                    players.names.push('czerwony');
                    break;
               case 3:
                    this.x = 50;
                    this.y = 50;
                    this.cutIcon = {x: 512, y: 512};
                    players.names.push('fioletowy');
                    break;
          }
     }

     draw(){
          ctx.drawImage(
               playersImg,
               this.cutIcon.x, this.cutIcon.y,//    pozycja wycinka obrazu
               512, 512,//    rozmiar wycinka

               fields.list[this.field].x + this.x,//    pozycje obrazu na canvacie 
               fields.list[this.field].y + this.y,

               50, 50//  rozmiar obrazu na canvasie
          );
     }

     static add(){
          for(let i = 0; i < players.count; i++){
               players.list.push(new players());
          }

     }

     changePoints(p){
          if(p != 0){
               gamePlay.next = false;

               if(p > 0){
                    this.points++;
                    setTimeout(() => this.changePoints(p-1), 200);
               }else{
                    this.points--;
                    setTimeout(() => this.changePoints(p+1), 200);
               }
          }else{
               gamePlay.next = true;
          }
     }

     static i = 1;

     move(a, step = 1){
          this.field = (this.field + 1) % fields.list.length;

          if(fields.list[this.field].rule === 'start' && step < a){
               gamePlay.continueMoving = a - step;
               fields.action(this.field); 
               return;
          }

          if(step < a){
               setTimeout(() => {
                    this.move(a, step + 1);
               }, 600);
               return;
          }

          fields.action(this.field);
}
     
};
///////////////////////////////////////////////////////////////////////////////////////
//   rysowanie planszy

function drawMap(){
     //////////////////////
     //  krawędzie pól
     for(let i = 100; i < 800; i+=100){
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, 100);
          ctx.moveTo(i, 400);
          ctx.lineTo(i, 500);
          ctx.stroke();
     }

     for(let i = 100; i < 500; i+=100){
          ctx.beginPath();
          ctx.moveTo(0, i);
          ctx.lineTo(100, i);
          ctx.moveTo(700, i);
          ctx.lineTo(800, i);
          ctx.stroke();
     }
     //////////////////////
     //  środkowy kwadrat
     ctx.beginPath();
     ctx.strokeRect(100, 100, 600, 300);
     ctx.stroke();
     //////////////////////
     //   rysowanie kart //   te karty to tylko dekoracja by pochwalić się transformacjami :)

     ctx.fillStyle = 'darkblue';

     ctx.save();
     ctx.translate(150, 377);
     ctx.rotate(angleToRadian(-10));
     ctx.scale(1, -1);   
     ctx.fillRect(0, 0, 55, 77);
     ctx.strokeRect(0, 0, 55, 77);
     ctx.restore()

     ctx.fillRect(150, 300, 55, 77);
     ctx.strokeRect(150, 300, 55, 77);

     ctx.save();
     ctx.translate(150, 377);
     ctx.rotate(angleToRadian(10));
     ctx.scale(1, -1);   
     ctx.fillRect(0, 0, 55, 77);
     ctx.strokeRect(0, 0, 55, 77);
     ctx.restore()
     //////////////////////
     //   grafika pól
     fields.list.forEach((el, i) => {
          if(i == 0) ctx.drawImage(startImg, el.x, el.y, 100, 100);
          else if(i == 7) ctx.drawImage(failedImg, el.x, el.y, 100, 100);
          else if(i == 11) ctx.drawImage(freedaysImg, el.x, el.y, 100, 100);
          else if(i == 18) ctx.drawImage(biggerFailImg, el.x, el.y, 100, 100);
          else if(i%2 == 0) ctx.drawImage(questionImg, el.x, el.y, 100, 100);
          else ctx.drawImage(eventImg, el.x, el.y, 100, 100);
     });
}
///////////////////////////////////////////////////////////////////////////////////////
//   główna animacja:

function Animate(){
     ctx.setTransform(1, 0, 0, 1, 0, 0);
     ctx.globalAlpha = 1;
     ctx.clearRect(0, 0, canvas.width, canvas.height);
     drawMap();

     //////////////////////
     //   rysowanie graczy
     for(pl of players.list){
          pl.draw();
     }

     UI.drawUi();

     requestAnimationFrame(Animate);
}
///////////////////////////////////////////////////////////////////////////////////////
//   UI:
const UI = {
     mood: 'roll',//    roll, event, question
     displayPlayer(){
          ctx.fillStyle = '#77DD77';
          ctx.font = '25px Arial';
          ctx.fillText(`Gracz: ${players.names[gamePlay.player]}`, canvas.width/2, canvas.height/2 -110);

          ctx.fillStyle = '#FFE57F';
          ctx.font = '15px Arial';
          ctx.fillText(`punkty: ${players.list[gamePlay.player].points}`, canvas.width/2, canvas.height/2 -80);
     },

     textFade: 0,
     fadeDirection: 'up',

     FadeAnimation(){
          if(this.fadeDirection == 'up'){
               this.textFade += 0.005;
          if(this.textFade > 1) this.fadeDirection = 'down';
          }else{
               this.textFade -= 0.005;
               if(this.textFade < 0){ this.fadeDirection = 'up'; this.textFade = 0}//     text fade musi być ustawione na 0 by uniknąc błędu w kórym kanał alfa przyjmuje wartości ujemne
          }
     },

     drawDice(){
          ctx.fillStyle = '#CDA4FF';

          ctx.globalAlpha = this.textFade;
          ctx.fillText(`Naciśnij spację by rzucić kością`, canvas.width/2, canvas.height/2);
          ctx.globalAlpha = 1;

          ctx.font = '20px Arial';
          if(gamePlay.dice != 0)ctx.fillText(gamePlay.dice, canvas.width/2, canvas.height/2 +40);
     },

     drawEvent(){
          let a;
          if(gamePlay.actionIndex > 4){
               ctx.fillStyle = '#77DD77'; 
               a = '+';
          }else {
               ctx.fillStyle = '#FF4D4D'; 
               a = '';
          }
          ctx.fillText(events[gamePlay.actionIndex][0], canvas.width/2, canvas.height/2);
          ctx.fillText(a + events[gamePlay.actionIndex][1], canvas.width/2+60, canvas.height/2 -80);
     },

     drawQuestion(){
          ctx.fillStyle = '#D6B4FF';

          ctx.fillText(questions.list[gamePlay.actionIndex].question, canvas.width/2, canvas.height/2 - 50);

          const ans = ['A. ', 'B. ', 'C. ', 'D. '];

          ctx.font = '12px Arial';

          for(let i = 0; i < 4; i++){
               ctx.fillText(ans[i] + questions.list[gamePlay.actionIndex].answears[i], canvas.width/2, canvas.height/2 -10 + 20*i);
          }

          questions.drawAnswearsButtons();
     },

     drawFailed(){
          ctx.font = '15 Arial';
          ctx.fillStyle = '#FF4D4D';
          ctx.fillText(`Za bardzo polegałeś na AI i wylądowałeś na poprawce`, canvas.width/2, canvas.height/2);
          ctx.fillText(`Tracisz jedną turę.`, canvas.width/2, canvas.height/2+20);
     },

     drawBiggerFail(){
          ctx.font = '15 Arial';
          ctx.fillStyle = '#FF4D4D';
          ctx.fillText(`Za bardzo polegałeś na AI i nie zdałeś do następnej klasy.`, canvas.width/2, canvas.height/2);
          ctx.fillText(`Udajesz się na poprawkę`, canvas.width/2, canvas.height/2+20);
     },

     drawFreeDays(){
          ctx.font = '15 Arial';
          ctx.fillStyle = '#FFE57F';
          ctx.fillText(`Doczekałeś się ferii! :)`, canvas.width/2, canvas.height/2);
          ctx.fillText(`Teraz możesz chwile odpocząć.`, canvas.width/2, canvas.height/2+20);
     },

     drawStart(){
          ctx.font = '15 Arial';
          ctx.fillStyle = '#FFE57F';
          ctx.fillText(`Zdałeś ten rok !!!`, canvas.width/2, canvas.height/2);
          ctx.fillText(`Powodzenia dalej`, canvas.width/2, canvas.height/2+20);

          ctx.fillStyle = '#77DD77';
          ctx.fillText('+20', canvas.width/2+60, canvas.height/2 -80);
     },

     GoTONext(){
          if(this.mood === 'roll') return;
          let h;

          if(this.mood === 'question') h = 80;
          else h = 60;

          ctx.globalAlpha = this.textFade;
          ctx.fillText(`Naciśnij spację by kontynuować`, canvas.width/2, canvas.height/2+80);
          ctx.globalAlpha = 1;
     },

     drawUi(){
          ctx.textAlign = 'center';

          UI.displayPlayer();

          UI.FadeAnimation();

          if(UI.mood == 'roll') UI.drawDice();
          else if (UI.mood == 'event') UI.drawEvent();
          else if(UI.mood == 'question') UI.drawQuestion();
          else if(UI.mood === 'failed') UI.drawFailed();
          else if(UI.mood === 'freedays') UI.drawFreeDays();
          else if(UI.mood === 'Bfailed') UI.drawBiggerFail();
          else if(UI.mood === 'start') UI.drawStart();

          if(gamePlay.next == true) UI.GoTONext();
          
     },
};
///////////////////////////////////////////////////////////////////////////////////////
//   rozgrywka:

const gamePlay ={
     player: 0,
     dice: 0,
     rolling: {possibility: true, count: 0, current: 0, time: 1},

     roll(p){
          if(!this.rolling.possibility && p !== true) return;
          this.rolling.possibility = false;

          if(this.rolling.count == 0){
               this.rolling.count = Math.floor(Math.random()*5+15);
          }

          this.dice = Math.floor(Math.random()*6+1);

          if(this.rolling.current >= this.rolling.count){
               this.rolling.possibility = true;
               this.rolling.current = 0;
               this.rolling.time = 1;
               this.rolling.count = 0;
               setTimeout(() => players.list[this.player].move(this.dice), 700);
          }else{
               this.rolling.current++;
               this.rolling.time += 0.35;
               setTimeout(() => this.roll(true), 25*this.rolling.time);
          }
     },

     nextPlayer(){
          this.player++;
          if(this.player >= players.list.length){
               this.player = 0;
          }
          if(players.list[this.player].block === true){
               players.list[this.player].block = false;
               this.nextPlayer();
          }
     },

     next: true,

     spaceFun(e){//  na tym etapie skończyły mi się pomysły na nazwy
          if(e.key !== ' ' || !this.next) return;

          if(UI.mood === 'start'){
               this.next = false;
               players.list[this.player].move(this.continueMoving);
               this.continueMoving = 0;
               return;
          }

          if(UI.mood === 'roll'){
               this.next = false;
               this.roll(e.key);
          }else{
               UI.mood = 'roll';
               this.nextPlayer();
          }
     },

     start(){
          ctx.strokeStyle = 'lightgreen';
          startAnimation = null;
          players.add();
          document.addEventListener('keydown', e => this.spaceFun(e));
          Animate();
     },

     actionIndex: undefined,
};

///////////////////////////////////////////////////////////////////////////////////////
//   Animacja startowa

let startAnimation = {
     x: 0,
     y: 0,
     borders: false,
     fields: false,
     center: false,
     cards: 0,
     showFields: 0,

     bordersAnimation: function(){
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(this.x, 0);
          ctx.moveTo(800, 500);
          ctx.lineTo(800-this.x, 500);

          ctx.moveTo(0, 0);
          ctx.lineTo(0, this.y);
          ctx.moveTo(800, 500);
          ctx.lineTo(800, 500-this.y);

          ctx.stroke();
     },

     centerAnimation: function(){
          ctx.beginPath();

          ctx.moveTo(100, 100);
          ctx.lineTo(100+this.x, 100);
          ctx.moveTo(700, 400);
          ctx.lineTo(700-this.x, 400);

          ctx.moveTo(100, 100);
          ctx.lineTo(100, 100 + this.y);
          ctx.moveTo(700, 400);
          ctx.lineTo(700, 400-this.y);

          ctx.stroke();
     },

     setborders: function(){
          canvas.style.cssText = `border: 1px solid lightgreen;`;
          this.borders = true;
     },

     drawFieldsAnimation: function(){/*      
          używam tylko y ponieważ wartości rosną  
          równolegle więc x i y przybierałyby dokładnie te same wartości.
          Zatem wystarczy użyć tylko jednej z nich
          */

          ctx.beginPath();

          for(let i = 100; i < 800; i+=100){
               ctx.moveTo(i, 0);
               ctx.lineTo(i, this.y);
               ctx.moveTo(i, 500);
               ctx.lineTo(i, 500-this.y);
          }

          for(let i = 100; i < 500; i+=100){
               ctx.moveTo(0, i);
               ctx.lineTo(this.y, i);
               ctx.moveTo(800, i);
               ctx.lineTo(800-this.y, i);
          }

          ctx.stroke();

          if(this.y == 100){
               this.x = 0;
               this.y = 0;
               this.fields = true;
          } 
     },

     animation: function(){
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.strokeStyle = 'lightgreen';

          if(this.borders == false){

               if(this.x != 800){
                    this.x+=8;
                    this.y+=5;
                    this.bordersAnimation();
               }

               if(this.x == 800 && this.y == 500){
                    this.setborders();
                    this.x = 0;
                    this.y = 0;
               }

               requestAnimationFrame(() => this.animation());
               return;
          }

          if(this.y != 100 && this.fields == false){
               this.y+=1;
               this.drawFieldsAnimation();

               requestAnimationFrame(() => this.animation());
               return;
          }

          for(let i = 100; i < 800; i+=100){
               ctx.beginPath();
               ctx.moveTo(i, 0);
               ctx.lineTo(i, 100);
               ctx.moveTo(i, 400);
               ctx.lineTo(i, 500);
               ctx.stroke();
          }

          for(let i = 100; i < 500; i+=100){
               ctx.beginPath();
               ctx.moveTo(0, i);
               ctx.lineTo(100, i);
               ctx.moveTo(700, i);
               ctx.lineTo(800, i);
               ctx.stroke();
          }
          
          if(this.center == false){
               if(this.x < 600){
                    this.x+=6;
                    this.y+=3;
                    this.centerAnimation();
               }else{
                    this.center = true;
                    this.x = 0;
                    this.y = 0;
               }

               requestAnimationFrame(() => this.animation());
               return;
          }else{
               ctx.beginPath();//  wymazanie ostatniej ścieżki
               ctx.strokeRect(100, 100, 600, 300);
               ctx.stroke();
          }

          if(this.cards == 0 && this.x != 55){
               this.x += 1.25;
               this.y += 1.75;
               ctx.save();
               ctx.strokeRect(150, 300, this.x, this.y);
               if(this.x == 55){
                    this.x = 0;
                    this.y = 0;
                    this.cards = 1;
               }
          }


          if(this.x != 10 && this.cards == 1){
               this.x += 1;//   0.05
               ctx.fillStyle = 'darkblue';
               ctx.save();

               ctx.translate(150, 377);
               ctx.scale(1, -1);//      odwracanie osi y
               ctx.rotate(angleToRadian(this.x));
               ctx.fillRect(0, 0, 55, 77);
               ctx.strokeRect(0, 0, 55, 77);

               ctx.restore();//    restore() prawraca wszystkie transformacje na domyślne

               ctx.fillRect(150, 300, 55, 77);
               ctx.strokeRect(150, 300, 55, 77);

               ctx.save();

               ctx.translate(150, 377);
               ctx.scale(1, -1);//      odwracanie osi y
               ctx.rotate(angleToRadian(-this.x));
               ctx.fillRect(0, 0, 55, 77);
               ctx.strokeRect(0, 0, 55, 77);

               ctx.restore();

               if(this.x >= 10){
                    this.cards = 2;
                    this.x = 0;
               };
          }
          
          if(this.cards == 2){
               ctx.save();
               ctx.translate(150, 377);
               ctx.rotate(angleToRadian(-10));
               ctx.scale(1, -1);   
               ctx.fillRect(0, 0, 55, 77);
               ctx.strokeRect(0, 0, 55, 77);
               ctx.restore()

               ctx.fillRect(150, 300, 55, 77);
               ctx.strokeRect(150, 300, 55, 77);

               ctx.save();
               ctx.translate(150, 377);
               ctx.rotate(angleToRadian(10));
               ctx.scale(1, -1);   
               ctx.fillRect(0, 0, 55, 77);
               ctx.strokeRect(0, 0, 55, 77);
               ctx.restore()
          }

          if(this.cards != 2){
               requestAnimationFrame(() => this.animation());
               return;
          }

          if(this.showFields < 22){
               //poniższe deklaracje służą czytelności kodu (wiem o koszcie wydajności)
               const it = fields.list[Symbol.iterator]();//  używam iteratora ponieważ pozwala 
               //   przemieszczać się tylko po danym odcinku tablicy (forEach nie da się przerwać, for of nie ma zmiennej i)
               let row = it.next();
               
               for(i = 0; i <= this.showFields; i++){
                    if(i == this.showFields && this.x < 1){
                         ctx.globalAlpha = this.x;
                         this.x+=0.1;//     0.02
                    }else if(this.x >= 1){
                         this.x = 0;
                         this.showFields++;
                    }

                    if(i == 0) ctx.drawImage(startImg, row.value.x, row.value.y, 100, 100);
                    else if(i == 7) ctx.drawImage(failedImg, row.value.x, row.value.y, 100, 100);
                    else if(i == 11) ctx.drawImage(freedaysImg, row.value.x, row.value.y, 100, 100);
                    else if(i == 18) ctx.drawImage(biggerFailImg, row.value.x, row.value.y, 100, 100);
                    else if(i%2 == 0) ctx.drawImage(questionImg, row.value.x, row.value.y, 100, 100);
                    else ctx.drawImage(eventImg, row.value.x, row.value.y, 100, 100);

                    ctx.globalAlpha = 1;
                    if(i == 21) break;
                    row = it.next();
               }
          }else{//  animacja zakończona
               gamePlay.start();
               return;//   zakonczenie animacji;
          }

          requestAnimationFrame(() => this.animation());
          //   użyłem tutaj f() strzałkowej by this przybrało wartość obiektu
     }
};

///////////////////////////////////////////////////////////////////////////////////////
//   Działanie menu:

let playersList = {
     li: document.querySelectorAll('ul > li'),
     listShowed: 0,
     chosen: undefined,
     selected: document.querySelector('#selected'),

     showList: function(e){
          if(e.target.tagName !== 'LI' && e.target.tagName !== 'SPAN') return;
          if(this.listShowed == 0){
               document.querySelectorAll('ul')[0].classList.add('show');
               this.listShowed = 1;
          }else{
               document.querySelectorAll('ul')[0].classList.remove('show');

               if(e.target != this.chosen){
                    this.chosen = e.target;
               }
               this.selected.textContent = this.chosen.textContent;
               this.listShowed = 0;
          }
     },
};
playersList.chosen = playersList.li[0];
playersList.selected.textContent = playersList.chosen.textContent;


document.querySelector('#players').addEventListener('click', e => playersList.showList(e));


function start(){
     playersList.li.forEach((el, i) => {
          if(el.textContent == playersList.selected.textContent){
               players.count = i+1;
          }
     });

     //   Razem z usunięciem elementów z DOM znikają również Listenery
     //   W ten sposób chce zaoszczędzić zasoby przeglądarki.
     document.querySelector('#players').remove();
     document.querySelector('#start').remove();
     playersList = null;

     document.querySelector('#container').appendChild(canvas);
     startAnimation.animation();
};

document.querySelector('#start').addEventListener('click', start);

//////////////////////////////////////////////////////////////////////////////////////////
//   Autor:
//   ~Kacper Słyszcio~

/*
     ps.
     Ta gra to projekt na konkurs informatyczny infosukces więc,
     jeśli kupiłeś ją na jakimś bazarku to ktoś cię uszukał :)
*/